// make sure to set these in your main sketch.js:
// - llm_base_url
// - llm_api_key (optional)

async function requestLLM(method, path, parametersOrCb, cb) {
  if (!llm_base_url) {
    throw new Error("llm_base_url is not set");
  }

  // make sure there is exactly one slash between the base url and the path
  let url = llm_base_url;
  if (url.endsWith("/")) {
    url = url.slice(0, -1);
  }
  if (!path.startsWith("/")) {
    path = "/" + path;
  }

  // assemble parameters for fetch call
  let options = {
    method: method,
    headers: {},
  };
  if (parametersOrCb && typeof parametersOrCb != "function") {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(parametersOrCb);
  }

  // handle API key
  let key = llm_api_key;
  if (key == "ask") {
    key = localStorage.getItem("LLM_API_KEY_" + url);
    if (!key) {
      key = prompt(
        "Please enter your LLM API key here. It will be stored in the website's local storage, only available to your browser."
      );
      if (key) {
        localStorage.setItem("LLM_API_KEY_" + url, key);
      }
    }
  }
  if (key) {
    options.headers["Authorization"] = "Bearer " + key;
  }

  let res;
  let data;
  let error;

  try {
    res = await fetch(url + path, options);
  } catch (e) {
    error = "There was an error communicating with the LLM API: " + e.message;
  }

  if (res) {
    let text = await res.text();
    let json;
    try {
      json = JSON.parse(text);
    } catch (e) {}

    if (res.ok && json) {
      data = json;
    } else if (res.ok) {
      error =
        "The LLM API returned something that is not JSON: " +
        text.slice(0, 200);
    } else {
      error = "The LLM API returned an error with response code " + res.status;
      if (json && json.error && json.error.message) {
        error += ": " + json.error.message;
      } else if (text) {
        error += ": " + text.slice(0, 200);
      }
      // clear stored API key if unauthorized
      if (res.status == 401 && llm_api_key == "ask") {
        localStorage.removeItem("LLM_API_KEY_" + url);
      }
    }
  }

  if (error) {
    console.error(error);
  }

  if (typeof parametersOrCb == "function") {
    parametersOrCb(data, error);
  } else if (typeof cb == "function") {
    cb(data, parametersOrCb, error);
  } else if (error) {
    throw new Error(error);
  }
  return data;
}

function registerTool(name, fn, description = "", params = {}) {
  return {
    type: "function",
    function: {
      name,
      description,
      parameters: {
        type: "object",
        properties: params,
        required: Object.keys(params),
        additionalProperties: false,
      },
    },
    fn, // this gets dropped when it's turned into JSON to be sent to the API
  };
}

// Same as requestLLM, but if the model asks for tools, runs them and asks
// once more for the final answer.
// Note: if tools are used, this adds the model's tool request and the tool
// results to parameters.messages.
async function requestLLMWithTools(method, path, parameters, cb) {
  let data, error;
  try {
    data = await requestLLM(method, path, parameters);
    let msg = data.choices[0].message;

    if (msg.tool_calls) {
      // add the model's tool request to the conversation
      parameters.messages.push(msg);

      // the model can ask for several tools at once, and each needs an answer
      for (let i = 0; i < msg.tool_calls.length; i++) {
        let call = msg.tool_calls[i];

        // find the tool the model asked for
        let tool;
        for (let j = 0; j < parameters.tools.length; j++) {
          if (parameters.tools[j].function.name == call.function.name) {
            tool = parameters.tools[j];
          }
        }

        // run it with the arguments the model chose (sent as a JSON string)
        let result = await tool.fn(JSON.parse(call.function.arguments));

        // the content has to be a string, even if the tool returned nothing
        let content;
        if (result === undefined || result === null) {
          content = "Done.";
        } else if (typeof result == "string") {
          content = result;
        } else {
          content = JSON.stringify(result);
        }

        parameters.messages.push({
          role: "tool",
          tool_call_id: call.id,
          content: content,
        });
      }

      // ask again, now that the results are in the conversation
      // tool_choice "none" means the model must answer in text this time,
      // rather than asking for more tools
      data = await requestLLM(method, path, {
        ...parameters,
        tool_choice: "none",
      });
    }
  } catch (e) {
    error = e.message;
  }

  if (cb) {
    cb(data, parameters, error);
  } else if (error) {
    throw new Error(error);
  }
  return data;
}
