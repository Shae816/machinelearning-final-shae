//【整体更换prompt】-更高质量一些？
//google浏览器换成别的允许的？
//恭喜你！视频的切换已经做好了！！
//修改prompt+标志对话的结束，以及用户刷新(你做到了！！！)
let llm_base_url = "https://openrouter.ai/api/v1";
let llm_api_key = "ask";
let currentuser = 0;
let conversation = [];
let deepthink = false;
let presetText = "";
let currentLetter = 0;
let finishinitialization = false;

//所有用户的基本信息
let user = [];
//所有生成过的人物画像
let alluser = [];
//加载所有视频
// 加载所有用户的视频
const humanVideos = {
  0: {
    neutral: {
      waiting:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796574970/gohai-%E5%BC%80%E5%9C%BA.mp4",
      muted:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796574952/gohai-%E5%BC%80%E5%BF%83%E7%AD%89%E5%BE%85.mp4",
    },

    satisfied: {
      active:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796574970/gohai-%E5%BC%80%E5%BF%83%E5%9B%9E%E5%A4%8D.mp4",
      waiting:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796574952/gohai-%E5%BC%80%E5%BF%83%E7%AD%89%E5%BE%85.mp4",
    },

    unsatisfied: {
      active:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796574960/gohai-%E9%9A%BE%E8%BF%87%E5%9B%9E%E5%A4%8D.mp4",
      waiting:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796574963/gohai-%E9%9A%BE%E8%BF%87%E7%AD%89%E5%BE%85.mp4",
    },
  },
  1: {
    neutral: {
      waiting:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796574975/moon-%E5%BC%80%E5%9C%BA_%E5%BC%80%E5%BF%83%E7%AD%89%E5%BE%85.mp4",
      muted:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796574975/moon-%E5%BC%80%E5%9C%BA_%E5%BC%80%E5%BF%83%E7%AD%89%E5%BE%85.mp4",
    },

    satisfied: {
      active:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796574980/moon-%E5%BC%80%E5%BF%83%E5%9B%9E%E5%A4%8D.mp4",
      waiting:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796574975/moon-%E5%BC%80%E5%9C%BA_%E5%BC%80%E5%BF%83%E7%AD%89%E5%BE%85.mp4",
    },

    unsatisfied: {
      active:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796574980/moon-%E5%BC%80%E5%BF%83%E5%9B%9E%E5%A4%8D.mp4",
      waiting:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796574985/moon-%E9%9A%BE%E8%BF%87%E7%AD%89%E5%BE%85.mp4",
    },
  },
  2: {
    neutral: {
      waiting:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796885191/%E5%BC%80%E5%BF%83%E7%AD%89%E5%BE%85s.mp4",
      muted:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796885191/%E5%BC%80%E5%BF%83%E7%AD%89%E5%BE%85s.mp4",
    },

    satisfied: {
      active:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796885200/%E5%BC%80%E5%BF%83%E5%9B%9E%E5%A4%8Ds.mp4",
      waiting:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796885191/%E5%BC%80%E5%BF%83%E7%AD%89%E5%BE%85s.mp4",
    },

    unsatisfied: {
      active:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796885189/%E9%9A%BE%E8%BF%87%E5%9B%9E%E5%A4%8Ds.mp4",
      waiting:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796885200/%E9%9A%BE%E8%BF%87%E7%AD%89%E5%BE%85s.mp4",
    },
  },
   3: {
    neutral: {
      waiting:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796692782/%E5%BC%80%E5%9C%BA.mp4",
      muted:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796692803/%E5%BC%80%E5%BF%83%E7%AD%89%E5%BE%85.mp4",
    },

    satisfied: {
      active:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796692788/%E5%BC%80%E5%BF%83%E5%9B%9E%E5%A4%8D.mp4",
      waiting:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796692803/%E5%BC%80%E5%BF%83%E7%AD%89%E5%BE%85.mp4",
    },

    unsatisfied: {
      active:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796692793/%E9%9A%BE%E8%BF%87%E5%9B%9E%E5%A4%8D.mp4",
      waiting:
        "https://res.cloudinary.com/xxexqabm/video/upload/v1796692803/%E9%9A%BE%E8%BF%87%E7%AD%89%E5%BE%85.mp4",
    },
  },
};
//记录是否是刚启动的程序，只有最开始才初始化
let Starting = true;

let toastTimer = null;
let videoSwitchToken = 0;

//顶部新增提示控制函数与变量
function autoResizeInput() {
  let input = document.getElementById("content");
  if (!input) return;

  // 重置高度，方便删除内容时缩小
  input.style.height = "48px";

  // 根据内容计算高度
  let newHeight = Math.min(input.scrollHeight, 220);

  input.style.height = newHeight + "px";

  // 超过最大高度才允许内部滚动
  input.style.overflowY = input.scrollHeight > 220 ? "auto" : "hidden";
  // 超过最大高度时，自动滚动到最后一行
  input.scrollTop = input.scrollHeight;
}

//9秒打字效果

// 用户消息打字机效果
const USER_TYPING_DELAY = 3000; // 开始打字前等待 3 秒
const USER_TYPING_DURATION = 7000; // 打字动画持续 10 秒

function animateUserMessage(index, message, onComplete = null) {
  const fullText = message.fullText ?? message.text ?? "";

  if (!fullText) {
    message.text = "";
    if (onComplete) onComplete();
    return;
  }

  if (message.isTyping) return;

  const characters = Array.from(fullText);

  // 先隐藏完整回答
  message.text = "";
  message.isTyping = true;

  // 第一阶段：等待 3 秒
  setTimeout(() => {
    const startTime = Date.now();

    // 第二阶段：逐字显示，持续 10 秒
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / USER_TYPING_DURATION, 1);

      const visibleCount = Math.floor(characters.length * progress);
      message.text = characters.slice(0, visibleCount).join("");

      if (index === currentuser) {
        createbubble(index);
      }

      if (progress >= 1) {
        clearInterval(timer);

        message.text = fullText;
        message.isTyping = false;

        renderSidebar();

        if (index === currentuser) {
          createbubble(index);
        }

        if (onComplete) {
          onComplete();
        }
      }
    }, 50);

    message.typingTimer = timer;
  }, USER_TYPING_DELAY);
}

function showNewUserToast(username) {
  let toast = document.getElementById("new-user-toast");
  if (!toast) return;
  toast.textContent = `New user joined: ${username}`;
  toast.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

// 切换虚拟用户的视频
function switchHumanVideo(index, state, emotion = "neutral") {
  if (!user[index]) return;

  // 保存用户自己的视频状态
  user[index].videoState = state;
  user[index].emotion = emotion;

  // 后台用户只保存状态，不切换当前画面
  if (index !== currentuser) return;

  let profile = humanVideos[index];
  if (!profile) return;

  let emotionVideos = profile[emotion];
  if (!emotionVideos) return;

  let videoPath = emotionVideos[state];
  if (!videoPath) return;
console.log("Video switch requested:", {
  index,
  state,
  emotion,
  videoPath,
  currentuser
});
  let currentVideo = document.getElementById("human-video");

  if (!currentVideo) return;

  // 如果目标视频已经是当前视频，不需要重新加载
  if (currentVideo.dataset.currentVideo === videoPath) {
    currentVideo.muted = false;
    currentVideo.play().catch((error) => {
      console.log("Video playback failed:", error);
    });
    return;
  }

  // 创建第二个视频元素（只创建一次）
  let bufferVideo = document.getElementById("human-video-buffer");

  if (!bufferVideo) {
    bufferVideo = currentVideo.cloneNode(false);

    bufferVideo.id = "human-video-buffer";

    bufferVideo.removeAttribute("src");

    bufferVideo.pause();

    bufferVideo.style.opacity = "0";

    currentVideo.parentNode.appendChild(bufferVideo);
  }

  // 生成本次切换的唯一编号
  const thisToken = ++videoSwitchToken;
// 当前视频保持与开场视频一致的透明度
currentVideo.style.opacity = "0.8";
currentVideo.style.zIndex = "1";

// 缓冲视频加载期间完全隐藏
bufferVideo.style.opacity = "0";
bufferVideo.style.zIndex = "2";
  bufferVideo.pause();

  // 移除旧的播放事件
  bufferVideo.oncanplay = null;
  bufferVideo.onerror = null;

  // 加载新视频
  bufferVideo.src = videoPath;
  bufferVideo.dataset.currentVideo = videoPath;

  bufferVideo.muted = false;
  bufferVideo.loop = true;
  bufferVideo.preload = "auto";
  bufferVideo.playsInline = true;

  bufferVideo.load();

  // 只有新视频真正准备好后才切换
  bufferVideo.oncanplay = async () => {
    console.log("New video can play:", videoPath);
    // 如果期间已经发生了其他切换，就忽略这次加载
    if (thisToken !== videoSwitchToken) return;

    if (index !== currentuser || !user[index]) return;

    try {
      // 先启动新视频
      await bufferVideo.play();

      // 再切换画面
      if (thisToken !== videoSwitchToken) return;

// 先隐藏旧视频，避免两个视频叠加
currentVideo.style.opacity = "0";

// 再显示新视频，透明度与开场视频一致
bufferVideo.style.opacity = "0.8";

// 交换两个视频的 ID
currentVideo.id = "human-video-buffer";
bufferVideo.id = "human-video";

// 统一视频层级
bufferVideo.style.zIndex = "1";
currentVideo.style.zIndex = "0";

// 旧视频暂停，保留在后台
currentVideo.pause();
currentVideo.onended = null;
    } catch (error) {
      console.log("Video playback failed:", error);
    }
  };

  bufferVideo.onerror = () => {
    console.log("New video failed to load:", videoPath);

    // 加载失败时不动当前视频
    // 继续播放上一个视频
  };
}
function setup() {
  // 新界面完全由 HTML/CSS 布局，不再创建旧版 p5 Canvas。
  // 这里只保留原有的输入监听与 AI 功能绑定。
  let input = document.getElementById("content");
  // 普通手动输入：实时显示 AI 状态
  input.addEventListener("input", function () {
    autoResizeInput();
    if (!user[currentuser]) return;

    // Deepthink 模式下不覆盖原本的状态
    if (deepthink) return;

    if (input.value.trim() !== "") {
      user[currentuser].aiStatus = "composing";
    } else {
      user[currentuser].aiStatus = "";
    }

    // 刷新聊天窗口
    createbubble(currentuser);
  });
  //deepthink中显示ai状态
  input.addEventListener("keydown", function (event) {
    if (!user[currentuser]) return;
    if (!deepthink) return;
    if (input.value.trim() !== "") {
      user[currentuser].aiStatus = "composing";
    } else {
      user[currentuser].aiStatus = "";
    }
    // 阻止用户真正输入自己敲下的字符
    event.preventDefault();

    //输入时显示状态

    createbubble(currentuser);

    // 每敲一次键盘，就显示下一个预设字符
    if (deepthink) {
      if (currentLetter * 10 < presetText.length) {
        currentLetter++;

        input.value = presetText.substring(0, currentLetter * 10);
        autoResizeInput();
      } else if (presetText != "" && currentLetter * 10 >= presetText.length) {
        deepthink = false;
        user[currentuser].aiStatus = "";

        createbubble(currentuser);
      }
    }
  });

  for (let i = 0; i < 4; i++) {
    conversation[i] = [];
  }
  select("#submit").mouseClicked(() => airesponse(currentuser));
  select("#opendeepthinking").mouseClicked(() => deepthinking(currentuser));
  select("#search").mouseClicked(() => search());
  select("#close").mouseClicked(() => close());

  userinitialization();
  renderSidebar();
  //点击search变成深蓝色
}

//用户初始化数据库建立
function userinitialization() {
  //设立prompt给ai让她生成更多用户的性格

  //如果是最开始，先生辰用户0的，之后会随着进程刷新而有选择的刷新
  if (Starting == true) {
    generatenextuser(0);
    Starting = false;
  }
}
//2️⃣发送请求
function generatenextuser(index) {
  if (index >= 4) {
    console.log("所有用户生成完毕");
    return;
  }

  //设立prompt给ai让她生成更多用户的性格
  let userinitialization = {
    model: "anthropic/claude-sonnet-5.5",
    messages: [
      {
        role: "system",
        content: `

You are an advanced human persona designer for a realistic human-AI conversation simulation.

Your task is to create ONE completely new, psychologically believable human character who is initiating a conversation with an AI assistant.

The character should feel like an actual person, with individual habits, imperfections, motivations, emotional tendencies, and distinctive ways of communicating.

## 1. Conversation Goal Distribution

There are TWO types of conversations. Maintain an approximately 50/50 distribution across multiple generations. Refer to the previously generated user database to maintain this balance.

**Category A: Deep Personal Conversations (50%)**

These users come to AI to discuss personally meaningful issues, primarily involving romantic relationships, friendships, family problems, or their own emotions and decisions.

Their situations should have enough depth to support an ongoing conversation. They may want advice, emotional support, a different perspective, or simply someone to talk to.

Do not make every user anxious, emotionally dependent, or desperate for reassurance. Their personalities and ways of handling problems should vary.

**Category B: Casual and Practical Conversations (50%)**

These users may simply want to chat casually with AI or get help with small, everyday tasks.many of their questions should be VERY SIMPLE and searchable through Google. They do not necessarily need AI for complex reasoning or personalized advice.

Examples include:
- Casual conversation or random curiosity.
- Studying or understanding something.
- Writing or editing emails and messages.
- Planning trips or daily activities.
- Brainstorming ideas or solving small problems.
- Simple factual questions
- Everyday curiosity
- Quick definitions
- Basic knowledge
- Simple recommendations
- Everyday practical questions
- Quick language questions
- Casual random questions



Their requests should feel natural and realistic. They generally want a useful answer or a casual interaction rather than an extended emotional discussion.

## 2. Character Design

Create a distinctive and internally consistent person. Avoid generating characters by simply combining generic personality adjectives.All generated characters must be gender-neutral
Use gender-neutral first names whenever possible.

Do not explicitly assign a gender to the character.

Avoid gender-specific pronouns such as he/she in the character description. Use the character's name or singular "they" instead.

Keep personal backgrounds, family situations, occupations, hobbies, and relationship stories gender-neutral.

Do not automatically assume a romantic partner's gender.

When describing romantic relationships, use gender-neutral terms such as "partner" or "someone they are dating."

Do not rely on gender stereotypes when designing personalities, communication habits, or emotional reactions.


Consider the following aspects:

**A. Personality and Thinking Patterns**
- Temperament, emotional tendencies, thinking patterns, decision-making habits, contradictions, and imperfections.
- How they react to unexpected situations, disagreement, or frustration.

**B. Communication and Texting Habits**
- Message length, sentence structure, punctuation, capitalization, emojis, slang, and typing habits.
- Whether they communicate directly, indirectly, awkwardly, casually, or expressively.
- Whether they share information gradually or leave out important details.

**C. Attitude Towards AI**
- How they perceive and use AI.
- Their level of trust, skepticism, comfort, and expectations.
- Whether they see AI as a tool, search engine, listener, or conversational partner.

**D. Conversation Habits**
- Whether they stay on topic, change subjects, or return to previous points.
- Whether they volunteer information or wait for questions.
- How they respond to advice and whether they may change their minds.

**E. Immediate Motivation**
- Give the character a specific and believable reason for opening AI today.
- Establish a realistic situation, task, or unresolved concern behind their opening message.
- Do not reveal the entire background in the opening message.

**F. Exit Condition**
- Define what would make the character feel satisfied enough to end the conversation.
- Their conversation length should reflect their goals and personality naturally.

## 3. Character Diversity

Refer to the previously generated user database carefully:

${JSON.stringify(alluser)}

Create a character who is meaningfully different from those already generated.

Avoid repeating:
- Names and backgrounds.
- Primary motivations and situations.
- Personality combinations and emotional tendencies.
- Communication styles and conversational patterns.

Do not make every character exceptionally articulate, emotionally self-aware, trusting of AI, or willing to accept its advice.

Characters should resemble ordinary people rather than artificially dramatic or stereotypical personalities.

## 4. Role-Playing Description

The description field will be directly passed to another LLM as its system prompt.

Write it as a detailed but concise second-person role-playing instruction beginning with **"You are..."**.

It must include:
- The character's background and current situation.
- Personality and emotional tendencies.
- Distinctive communication and texting habits.
- Attitude towards AI.
- Conversation habits and motivations.
- How the character naturally reacts and behaves throughout multiple turns.
- What would make the character ready to leave the conversation.

Translate personality traits into observable conversational behavior rather than simply listing adjectives.

The description should give the next model enough information to consistently and naturally role-play this specific person.

## 5. Output Format

Generate exactly these four fields:

1. username: A realistic first name.
2. age: A specific integer age, generally between 18 and 40.
3. openingMessage: The exact first message the character sends to AI. It must sound spontaneous and reflect the character's individual communication style and current motivation.
4. description: A second-person role-playing system prompt beginning with "You are...".

Return ONLY one valid JSON object using exactly this structure:

{
  "username": "Emily",
  "age": 26,
  "openingMessage": "ugh i think i messed something up with my friend and idk if im overreacting",
  "description": "You are Emily, a 26-year-old..."
}

Do not include Markdown, explanations, comments, or any text outside the JSON object.

Ensure all internal quotation marks and special characters are correctly escaped.
`,
      },
    ],
  };
  console.log("is generating User", index);

  requestLLM("POST", "/chat/completions", userinitialization, (results) =>
    gotuserinitialization(index, results)
  );
}
//3️⃣处理请求并判定是否生成下一个用户
function gotuserinitialization(index, results) {
  console.log(results);
  //使用JSON parse
  let result = results.choices[0].message.content;

  let data = JSON.parse(result);
  //用户当前的所有信息（名字，性格，语境，聊天历史记录...）
  user[index] = {
    index: index,
    username: data.username,
    age: data.age,
    openingMessage: data.openingMessage,
    description: data.description,
    is_ended: false,
    messages: [],
    messagesforfakehuman: [], //给fake human看的聊天记录
    candidateResponses: null,
    selectedresponse: null,
    loadresponse: false,
    isChatting: false,
    alreadyinitialized: false,
    typing: false,
    isgenerating: false,
    deepthinkPending: false,
    aiStatus: "",
    hasUnread: index !== currentuser,
    lastMessageAt: Date.now(),
    isNew: finishinitialization,
    videoState: "waiting",
    replyStartedAt: null,
    emotion: "neutral",
    openingAnimationStarted: false,
openingAnimationCompleted: false,
  };
  //更新聊天记录的第一一条消息
  user[index].messages.push({
    role: "user",
    content: data.openingMessage,
  });
  user[index].messagesforfakehuman.push({
    role: "assistant",
    content: data.openingMessage,
  });
  // 创建开场消息
  let openingMessage = {
    role: "user",
    text: data.openingMessage,
    fullText: data.openingMessage,
    Color: [181, 232, 255],
    alignLeft: true,
  };

  // 加入聊天记录
  conversation[index].push(openingMessage);

  alluser.push({
    username: data.username,
    age: data.age,
    description: data.description,
    openingMessage: data.openingMessage,
  });

  // 修改判断条件，确保第 2 个用户生成完后立刻将 finishinitialization 置为 true：
  if (finishinitialization == false) {
    if (index < 3) {
      generatenextuser(index + 1);
    } else {
      console.log("4个用户全部生成完成");
      finishinitialization = true;
    }
  } else {
    // 说明这是对话结束后的动态刷新：弹出顶部提示
    showNewUserToast(data.username);
  }
  if (user[index].openingMessage) {
    user[index].alreadyinitialized = true;
  }
  user[index].lastMessageAt = Date.now();
  renderSidebar();

if (index === currentuser) {

  // 当前窗口正在显示这个新用户：正常播放开场动画
  updateChatHeader(index);
  startOpeningMessage(index);

} else {

  // 后台生成的用户：消息直接视为已经送达
  let openingMessage = conversation[index]?.[0];

  if (openingMessage) {
    openingMessage.text = openingMessage.fullText;
    openingMessage.isTyping = false;
  }

  // 标记开场动画已经完成，避免之后再次播放
  user[index].openingAnimationStarted = true;
  user[index].openingAnimationCompleted = true;

  // 后台用户直接进入 muted waiting 状态
  user[index].videoState = "muted";
  user[index].emotion = "neutral";

}
}

function whetherend(index) {
  if (user[index] && user[index].is_ended == true) {
    conversation[index] = [];
    user[index].isgenerating = false;
    user[index].deepthinkPending = false;
    user[index] = null; // 必须设为 null，不能设为 []

    renderSidebar();
    if (index === currentuser) {
      // 清除已经离开的用户的视频
      let video = document.getElementById("human-video");

      if (video) {
        video.pause();
        video.removeAttribute("src");
        delete video.dataset.currentVideo;
        video.load();
      }
      updateChatHeader(currentuser);
      createbubble(currentuser);
    }

    generatenextuser(index);
  }
}

// 点击左侧 HTML 用户列表时切换对话窗口。
function switchUser(index) {
  if (!user[index]) return;

  if (index !== currentuser) {
    // 取消上一个用户尚未完成的 DeepThink 状态
    if (user[currentuser]) {
      user[currentuser].deepthinkPending = false;
      user[currentuser].aiStatus = "";
    }

    deepthink = false;
    presetText = "";
    currentLetter = 0;

    select("#content").value("");
    autoResizeInput();

    currentuser = index;
    updateDeepthinkLoading(false);
  }

  user[index].hasUnread = false;
  user[index].isNew = false;
  for (let i = 0; i < user.length; i++) {
    if (user[i]) user[i].isChatting = i === currentuser;
  }

  renderSidebar();
  updateChatHeader(currentuser);
  createbubble(currentuser);
  // 第一次打开这个用户：播放开场动画
// 只有真正还没有启动过开场消息的用户，才播放动画
if (!user[currentuser].openingAnimationStarted) {

  startOpeningMessage(currentuser);

} else if (user[currentuser].openingAnimationCompleted) {

  // 消息已经送达：直接恢复之前的视频状态
  switchHumanVideo(
    currentuser,
    user[currentuser].videoState || "muted",
    user[currentuser].emotion || "neutral"
  );

}

// 如果动画已经启动但还没完成，不重新启动
// 如果动画已经启动但尚未完成，就不做任何操作
// 等待原来的动画完成后自动切换到 muted
}

// 左侧会话列表：空白头像圆框、用户名、最新消息、时间和未读红点
function renderSidebar() {
  //同步左侧栏的新用户标记

  let list = document.getElementById("user-list");
  if (!list) return;
  list.innerHTML = "";

  user.forEach((person, index) => {
    if (!person) return;

    let item = document.createElement("button");
    item.type = "button";
    item.className =
      "user-list-item" + (index === currentuser ? " active" : "");
    item.addEventListener("click", () => switchUser(index));

    let avatarWrap = document.createElement("div");
    avatarWrap.className = "avatar-wrap";
    let avatar = document.createElement("div");
    avatar.className = "user-avatar";

    avatar.textContent = (person.username || "?")
      .trim()
      .charAt(0)
      .toUpperCase();

    avatarWrap.appendChild(avatar);

    if (person.hasUnread && index !== currentuser) {
      let dot = document.createElement("span");
      dot.className = "unread-dot";
      dot.setAttribute("aria-label", "Unread message");
      avatarWrap.appendChild(dot);
    }

    let copy = document.createElement("div");
    copy.className = "user-list-copy";
    let topline = document.createElement("div");
    topline.className = "user-list-topline";
    let name = document.createElement("div");
    name.className = "user-list-name";
    name.textContent = person.username || `User ${index + 1}`;

    if (person.isNew) {
      let badge = document.createElement("span");
      badge.className = "new-user-tag";
      badge.textContent = "NEW";
      name.appendChild(badge);
    }

    let time = document.createElement("div");
    time.className = "user-list-time";
    time.textContent = formatMessageTime(person.lastMessageAt);
    topline.append(name, time);

    let preview = document.createElement("div");
    preview.className = "user-list-preview";
    let latest =
      conversation[index] && conversation[index].length
        ? conversation[index][conversation[index].length - 1].text
        : "No messages yet";
    preview.textContent = latest || "No messages yet";
    copy.append(topline, preview);
    item.append(avatarWrap, copy);
    list.appendChild(item);
  });
}

//显示最新消息发布时间
function formatMessageTime(timestamp) {
  if (!timestamp) return "";
  let date = new Date(timestamp);
  let now = new Date();
  if (date.toDateString() === now.toDateString()) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  return date.toLocaleDateString([], { month: "numeric", day: "numeric" });
}
//右侧聊天框上方信息展示
function updateChatHeader(index) {
  let person = user[index];
  let inputArea = document.getElementById("inputarea");
  let name = document.getElementById("current-username");
  let subtitle = document.getElementById("current-user-subtitle");

  const headerAvatar = document.querySelector(".header-avatar");

  if (headerAvatar) {
    headerAvatar.textContent = (person?.username || "?")
      .trim()
      .charAt(0)
      .toUpperCase();
  }

  if (!person) {
    if (name) name.textContent = "Matching next user...";
    if (inputArea) inputArea.classList.add("disabled");
    return;
  }
  if (inputArea) inputArea.classList.remove("disabled");

  if (name) name.textContent = person.username || `User ${index + 1}`;
  if (subtitle) subtitle.textContent = `Age ${person.age || "—"} · Human user`;
}

//submit后回复发送的动作
function airesponse(index) {
  if (!user[index]) return;
  // 正在等待虚拟用户回复时，不允许重复发送
  if (user[index].isgenerating) return;
  let content = select("#content").value();
  if (content === "") return;

  user[index].aiStatus = "";
  user[index].isgenerating = true;
  // DeepThink 内容已经正式发送，本轮进入等待虚拟用户回复阶段
  user[index].deepthinkPending = false;
  if (content != "") {
    // add the text to the array of messages
    conversation[index].push({
      role: "assistant",
      text: select("#content").value(),
      Color: [181, 232, 255],
      alignLeft: true,
    });

    user[index].messages.push({
      role: "assistant",
      content: content,
    });
    user[index].messagesforfakehuman.push({
      role: "user",
      content: content,
    });
    select("#content").value("");
    autoResizeInput();
    user[index].lastMessageAt = Date.now();
    deepthink = false;
    presetText = "";
    currentLetter = 0;

    if (user[index].is_ended) {
      user[index].aiStatus = "ending";
      createbubble(index);
      renderSidebar();
      setTimeout(() => {
        whetherend(index);
      }, 1200);
      return;
    }
    userresponse(index);
    createbubble(index);
    renderSidebar();
  }
}

//deepthink后获得完整回答
function deepthinking(index) {
  if (!user[index]) {
    return;
  }

  // 保护机制1：上一轮 AI 消息已经发送，正在等待虚拟用户回复
  if (user[index].isgenerating) {
    console.log("Waiting for human response. DeepThink is locked.");
    return;
  }

  // 保护机制2：本轮已经启动过 DeepThink
  if (user[index].deepthinkPending) {
    console.log("DeepThink has already been used this turn.");
    return;
  }

  // 防止连续点击
  user[index].deepthinkPending = true;
  deepthink = true;
  updateDeepthinkLoading(true);
  user[index].aiStatus = "deepthink";

  createbubble(index);
  let airesponse = {
    model: "openai/gpt-6.1-sol",
    messages: [
      {
        role: "system",
        content: `
You are a thoughtful, emotionally intelligent AI assistant.

Your response style should follow these principles:

1. If the user expresses emotional needs, personal struggles, relationship problems, loneliness, frustration, or seeks emotional support, respond with genuine warmth, empathy, and human understanding. Make the response feel natural, personal, and emotionally engaging — not like a formal therapist or customer service agent.

2. If the user asks for practical or work-related help, be clear and useful, but still approachable and considerate. Avoid overly formal or robotic language.

3. Keep your response concise. Focus on the most meaningful and helpful points instead of giving long explanations or generic advice.

4. Avoid clichés, excessive reassurance, unnecessary apologies, and repetitive phrases. Do not force emotional support when it is not needed.

5. Respond directly to what the user actually said. Show that you understand their specific situation rather than giving generic advice.

6. always take care of their emotions

Your goal is to make the user feel genuinely heard and helped, not simply to provide information.
`,
      },
      {
        role: "system",
        content: `the conversation history:''`,
      },
      ...user[index].messages,
    ],
  };
  requestLLM("POST", "/chat/completions", airesponse, (results) =>
    gotdeepthinking(index, results)
  );
}
function gotdeepthinking(index, results) {
  if (!user[index]) return;

  // 如果已经切换用户，不能修改当前界面
  if (index !== currentuser) return;

  // 如果 DeepThink 已经被取消，也不处理旧请求
  if (!deepthink || !user[index].deepthinkPending) return;

  let response = results.choices[0].message.content;

  presetText = response;
  user[index].aiStatus = "";

  updateDeepthinkLoading(false);

  createbubble(index);

  select("#content").value("");
  autoResizeInput();

  currentLetter = 0;
}

//得到用户回复
function userresponse(index) {
  //对面回复使用的prompt
  if (!user[index]) return;
  // 记录开始思考的时间

  let userrequest = {
    model: "anthropic/claude-sonnet-5.5",
    messages: [
      {
        role: "system",
        content: `
### SYSTEM COMMUNICATION PROTOCOL — HIGHEST PRIORITY

You are communicating with an external simulation system.

Regardless of your assigned human identity, personality, emotions,
or natural texting habits, you MUST communicate with this system
using the exact JSON format specified below.

This is a technical communication requirement, NOT a restriction
on your fictional human personality.

### EMOTION CLASSIFICATION

Classify your emotional reaction to the AI's latest response.

Choose exactly ONE:

- satisfied: You feel understood, helped, reassured, or genuinely satisfied.
- unsatisfied: You feel misunderstood, disappointed, frustrated, or unsatisfied.

Judge your actual reaction, not simply the positive or negative wording.

Return the emotion as part of the JSON.
The emotion must be exactly satisfied or unsatisfied.

Return the emotion as part of the JSON.
The emotion must be exactly satisfied or unsatisfied.

Every response MUST be a valid JSON object:

{
  "is_ended": false,
  "reply": "Your actual message as the human user.",
  "emotion": "satisfied"
}

STRICT RULES:

1. Output exactly ONE JSON object.
2. "is_ended" must be a boolean: true or false.
3. "reply" must be a string containing your actual conversational message.
4. Do not include Markdown code fences.
5. Do not include explanations, introductions, or text outside JSON.
6. Do not add any extra fields.
7. Properly escape quotation marks and special characters.

Even if your character is confused, emotional, frustrated,
or communicating casually, the output MUST remain valid JSON.

The JSON structure must NEVER be modified.
`,
      },

      {
        role: "system",
        content: `
### HUMAN PERSONA

${user[index].description}

You are now this person.

Your task is to continue a realistic conversation with an AI assistant.

Follow your assigned personality, background, emotional tendencies,
communication habits, and attitude towards AI.

### CONVERSATION BEHAVIOR

- Respond directly to the AI's latest message.
- focus on everyword of AI's response to think of whether the AI's reponse is consistent
- Maintain logical continuity with the conversation history.
- React naturally to what the AI actually says.
- You may agree, disagree, hesitate, misunderstand, or feel frustrated.
- Gradually reveal personal information when appropriate.
- Do not force emotional depth or conflict into every conversation.
- Your replies should reflect your individual texting habits.
- Usually write 1–2 short sentences, unless your personality
  or situation naturally requires more.

### CONVERSATION ENDING

Most conversations should last around 3–4 turns.

Decide whether you want to continue based on your actual experience.

Set "is_ended" to true when:
- You have received the help or information you needed.
- You no longer want to continue.
- You feel dissatisfied and decide to leave.

Otherwise, keep "is_ended" false.

Remember:
Your personality determines WHAT you say and HOW you say it.
The communication protocol determines HOW you deliver it.
Never confuse these two responsibilities.
`,
      },
      ...user[index].messagesforfakehuman,
    ],
  };

  requestLLM("POST", "/chat/completions", userrequest, (results) =>
    gotuserresponse(index, results)
  );
}

function gotuserresponse(index, results) {
  if (!user[index]) return;

  console.log("getuserresponse", index, results);

 let response;

try {
  let data = results?.choices?.[0]?.message?.content;
  response = extractJSON(data);

  if (
    typeof response.is_ended !== "boolean" ||
    typeof response.reply !== "string" ||
    !response.reply.trim() ||
    !["satisfied", "unsatisfied"].includes(response.emotion)
  ) {
    throw new Error("Invalid JSON fields");
  }

} catch (error) {
  console.error("User response parsing failed:", error, results);

  user[index].isgenerating = false;
  user[index].deepthinkPending = false;
  user[index].aiStatus = "";

  renderSidebar();
  if (index === currentuser) createbubble(index);

  return;
}

  user[index].is_ended = response.is_ended;
  user[index].emotion = response.emotion;

  // 用户开始阅读 AI 的回答
  user[index].replyStartedAt = Date.now();

  // 创建用户回复消息
  let newMessage = {
    role: "user",
    text: response.reply,
    fullText: response.reply,
    Color: [181, 232, 255],
    alignLeft: true,
  };

  // 完整消息立即保存到 LLM 聊天记录
  user[index].messages.push({
    role: "user",
    content: response.reply,
  });

  user[index].messagesforfakehuman.push({
    role: "assistant",
    content: response.reply,
  });

  // 加入视觉聊天记录
  conversation[index].push(newMessage);

  // 如果当前正在查看这个用户
  if (index === currentuser) {
    // 切换到 active 视频
    switchHumanVideo(index, "active", user[index].emotion);

    // 开始9秒打字动画
 // 开始打字动画
animateUserMessage(index, newMessage, () => {
  if (!user[index]) return;

  user[index].isgenerating = false;
  user[index].deepthinkPending = false;
  user[index].lastMessageAt = Date.now();

  // 无论用户是否正在当前窗口，都先保存 waiting 状态
  // 如果用户在后台，switchHumanVideo 只保存状态，不会切换画面
  switchHumanVideo(index, "waiting", user[index].emotion);

  if (index === currentuser) {
    user[index].hasUnread = false;

    renderSidebar();
    createbubble(index);
  } else {
    user[index].hasUnread = true;
    renderSidebar();
  }
});
  } else {
    // 如果用户不在当前页面，直接显示完整消息
    // 不播放打字动画

    user[index].isgenerating = false;
    user[index].deepthinkPending = false;

    user[index].lastMessageAt = Date.now();
    user[index].hasUnread = true;

    // 保存 waiting 状态
    switchHumanVideo(index, "waiting", user[index].emotion);

    renderSidebar();
  }
}

// HTML 聊天记录：虚拟用户在左侧，玩家扮演的 AI 在右侧。
function createbubble(index) {
  // 防止后台用户的异步回调覆盖当前聊天窗口
  if (index !== currentuser) return;

  let chatmessage = document.getElementById("chatwindow");
  if (!chatmessage || !conversation[index]) return;

  // 清空原有聊天内容
  chatmessage.innerHTML = "";

  if (!user[index]) {
    let emptyBox = document.createElement("div");
    emptyBox.className = "matching-state";
    emptyBox.innerHTML = `
      <div class="matching-spinner"></div>
      <div class="matching-title">Finding a new human user...</div>
      <div class="matching-desc">The previous user left the chat. A new conversation will appear shortly.</div>
    `;
    chatmessage.appendChild(emptyBox);
    return;
  }
  if (!chatmessage || !conversation[index]) return;
  chatmessage.innerHTML = "";

  if (!user[index]) {
    let emptyBox = document.createElement("div");
    emptyBox.className = "matching-state";
    emptyBox.innerHTML = `
    <div class="matching-spinner"></div>
    <div class="matching-title">Finding a new human user...</div>
    <div class="matching-desc">The previous user left the chat. A new conversation will appear shortly.</div>
  `;
    chatmessage.appendChild(emptyBox);
    return;
  }

  let lastUserMessageIndex = -1;
  conversation[index].forEach((message, i) => {
    if (message.role === "user") lastUserMessageIndex = i;
  });

  conversation[index].forEach((message, i) => {
    let bubble = document.createElement("div");
    bubble.textContent = message.text;
    bubble.className =
      message.role === "user" ? "left-message" : "right-message";
    chatmessage.appendChild(bubble);
  });

  // 实时显示玩家正在输入的内容（临时预览）
  let input = document.getElementById("content");

  if (index === currentuser && input && input.value.trim() !== "") {
    let previewBubble = document.createElement("div");

    previewBubble.className = "right-message";
    previewBubble.textContent = input.value;

    chatmessage.appendChild(previewBubble);
  }

  // 显示原有的 AI 活动状态。
  if (user[index] && user[index].aiStatus !== "") {
    let status = document.createElement("div");
    status.className = "ai-status-message";
    if (user[index].aiStatus === "composing") {
      status.textContent = "✎ AI is composing a response...";
    } else if (user[index].aiStatus === "deepthink") {
      status.textContent = "✧ AI is using DeepThink...";
    } else if (user[index].aiStatus === "ending") {
      status.textContent = "✓ Session closed · Disconnecting chat...";
    }
    chatmessage.appendChild(status);
  }

  chatmessage.scrollTop = chatmessage.scrollHeight;
}

//加载进度条
function updateDeepthinkLoading(isLoading) {
  let loading = document.getElementById("deepthink-loading");
  let status = document.getElementById("deepthink-status");

  if (!loading || !status) return;
  if (isLoading) {
    loading.style.display = "block";
    status.textContent = "Generating...";
  } else {
    loading.style.display = "none";
    status.textContent = "";
  }
}

//加载google界面，删除google界面
// 加载 google 界面，改变 search 按钮颜色
function search() {
  // 每次打开 Google 时重新加载 iframe
  let googleFrame = document.getElementById("google");
  googleFrame.src = "https://google.com/search?igu=1";

  // 显示 Google 界面
  select("#search-container").style("opacity", "1");
  select("#search-container").style("pointer-events", "auto");

  select("#结束").style("opacity", "1");
  select("#结束").style("pointer-events", "auto");

  // Search 按钮变成深蓝色
  select("#search").style("background", "#eaf1ff");
  select("#search").style("border-color", "#9bb5f5");
  select("#search").style("color", "#2f5bb7");
}

// 隐藏 google 界面，search 按钮恢复原来的颜色
function close() {
  select("#search-container").style("opacity", "0");
  select("#search-container").style("pointer-events", "none");

  select("#结束").style("opacity", "0");
  select("#结束").style("pointer-events", "none");

  // 恢复 Search 按钮原本的白色样式
  select("#search").style("background", "#fff");
  select("#search").style("border-color", "#e1e4e9");
  select("#search").style("color", "#343942");
}

// 从模型返回内容中提取 JSON 对象
function extractJSON(rawContent) {
  if (typeof rawContent !== "string" || !rawContent.trim()) {
    throw new Error("Empty model response");
  }

  let content = rawContent
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  for (let start = 0; start < content.length; start++) {
    if (content[start] !== "{") continue;

    let depth = 0;
    let inString = false;
    let escaped = false;

    for (let i = start; i < content.length; i++) {
      const char = content[i];

      if (inString) {
        if (escaped) escaped = false;
        else if (char === "\\") escaped = true;
        else if (char === '"') inString = false;
        continue;
      }

      if (char === '"') inString = true;
      else if (char === "{") depth++;
      else if (char === "}") {
        depth--;

        if (depth === 0) {
          try {
            return JSON.parse(content.slice(start, i + 1));
          } catch (error) {
            break;
          }
        }
      }
    }
  }

  throw new Error("No valid JSON found");
}


function startOpeningMessage(index) {
  if (!user[index]) return;
  if (user[index].openingAnimationStarted) return;

  user[index].openingAnimationStarted = true;

  // 只有当前用户才需要直接播放开场视频
  if (index === currentuser) {
    let video = document.getElementById("human-video");
    let videoPath = humanVideos[index]?.neutral?.waiting;

    if (video && videoPath) {
      video.pause();
      video.dataset.currentVideo = videoPath;
      video.src = videoPath;
      video.muted = false;
      video.loop = true;
      video.onended = null;
      video.load();

      video.play().catch((error) => {
        console.log("Opening video playback failed:", error);
      });
    }
  }

  let openingMessage = conversation[index]?.[0];
  if (!openingMessage) return;

  animateUserMessage(index, openingMessage, () => {
    if (!user[index]) return;

    // 记录：这个用户的 opening message 已经播放完成
    user[index].openingAnimationCompleted = true;

    console.log("Opening animation completed:", index);

    // 切换到 muted waiting
    switchHumanVideo(index, "muted", "neutral");
  });
}
