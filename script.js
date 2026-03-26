const storyData = {
    start: {
        title: "第一章：命中注定的轉角",
        text: "新學期的第一天，你匆忙地跑向學校。在校園的轉角處，你不小心撞到了一個咬著吐司的女孩！「好痛...」女孩跌坐在地上。",
        progress: 10,
        choices: [
            { text: "「不好意思！你沒事吧？」溫柔地伸出手拉她一把。", target: "node_apologize" },
            { text: "（裝酷）「走路要看路啊，平民。」", target: "node_cool" }
        ]
    },
    node_apologize: {
        title: "第二章：善意的開始",
        text: "女孩扶著你的手站了起來，笑著說：「沒關係啦，我也跑太快了。你是新來的轉學生嗎？」她熱情地帶你認識了校園。到了午餐時間...",
        progress: 30,
        choices: [
            { text: "「一起吃午餐吧？」邀請她一起吃便當", target: "node_lunch_together" },
            { text: "肚子好餓，自己默默去福利社買麵包", target: "node_lunch_alone" }
        ]
    },
    node_cool: {
        title: "第二章：冰冷的視線",
        text: "女孩不敢置信地瞪了你一眼，拍拍裙子上的灰塵氣呼呼地走掉。結果到了班上，你發現她剛好坐在你旁邊，氣氛降到冰點...",
        progress: 30,
        choices: [
            { text: "主動搭話，為早上的態度道歉化解尷尬", target: "node_talk" },
            { text: "繼續保持高冷不說話，誰先開口誰就輸了", target: "node_silent" }
        ]
    },
    node_lunch_together: {
        title: "第三章：共同的興趣",
        text: "你們在頂樓一起吃午餐，聊得很開心，竟然發現兩人都喜歡同一款冷門電玩！放學鐘聲響起，你決定...",
        progress: 60,
        choices: [
            { text: "「要不要去挑一場？」約她去街機廳打遊戲", target: "ending_arcade" },
            { text: "「順路的話，一起走吧？」邀請她結伴回家", target: "ending_romance" }
        ]
    },
    node_lunch_alone: {
        title: "第三章：福利社保衛戰",
        text: "你在福利社又遇到了她，她正盯著架上最後一個「限量豪華炒麵麵包」流口水，但似乎忘了帶錢包。",
        progress: 60,
        choices: [
            { text: "霸氣買下來送她：「算我請你的！」", target: "ending_bread" },
            { text: "無情地買走最後一個，在旁邊津津有味地吃", target: "ending_bad" }
        ]
    },
    node_talk: {
        title: "第三章：其實是個好人",
        text: "你為早上的無禮道歉，她笑了笑說其實也沒放在心上。下午的數學課，她甚至好心地借你沒抄完的筆記看。",
        progress: 60,
        choices: [
            { text: "為了答謝她，下課去販賣機請她喝飲料", target: "ending_friends" },
            { text: "「那個...我筆記可以晚點用手機還妳嗎？」趁機要聯絡方式", target: "ending_romance" }
        ]
    },
    node_silent: {
        title: "第三章：無聲的同桌",
        text: "你們就這樣保持著沉默，彷彿中間隔著一堵無形的牆。直到放學鐘聲響起，她收拾書包準備離開。",
        progress: 60,
        choices: [
            { text: "就這樣默默收拾東西，看著她離開", target: "ending_lonely" },
            { text: "鼓起勇氣，微小聲地說句「明天見」", target: "ending_friends" }
        ]
    },
    // Endings (結局)
    ending_arcade: {
        isEnding: true,
        title: "結局一：最佳遊戲戰友 🎮",
        text: "你們在街機廳大殺四方，默契十足！雖然沒有發展成戀愛關係，但你收穫了一個願意陪你破關的珍貴好戰友！這樣的青春也很熱血呢！"
    },
    ending_romance: {
        isEnding: true,
        title: "結局二：青春的起點 🌸",
        text: "夕陽下的街道，你們並肩走在回家的路上，影子被拉得好長好長。微風輕拂過她的髮絲，你們相視而笑...也許，這就是高中生活最浪漫的開端。"
    },
    ending_bread: {
        isEnding: true,
        title: "結局三：炒麵麵包之戀 🥖",
        text: "「謝謝你！這個麵包超好吃的！」女孩露出燦爛的笑容。因為這個炒麵麵包，她約定以後每天都要跟你一起吃午餐分享便當。美食戀愛喜劇，堂堂展開！"
    },
    ending_bad: {
        isEnding: true,
        title: "結局四：孤單的吃貨 😢",
        text: "你大口吃著美味的炒麵麵包，卻沒注意到女孩充滿殺氣的眼神。從那天起，她再也沒跟你說過一句話。看來這三年只有美食能陪伴你了。"
    },
    ending_friends: {
        isEnding: true,
        title: "結局五：平凡的同桌 📚",
        text: "你們成為了會互相打招呼、偶爾借借筆記聊天的普通朋友。日子一天天過去，雖然平淡，但這種溫馨平靜的中學日常，其實也很不錯啦。"
    },
    ending_lonely: {
        isEnding: true,
        title: "結局六：孤寂的高中生活 🍂",
        text: "你選擇了封閉自己，三年來你們再也沒有交集。成為了一個邊緣人的你，回首高中生涯，只留下一聲輕輕的嘆息..."
    }
};

// DOM 元素選取
const homeScreen = document.getElementById('home-screen');
const storyScreen = document.getElementById('story-screen');
const endingScreen = document.getElementById('ending-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const storyTitle = document.getElementById('story-title');
const storyText = document.getElementById('story-text');
const choicesContainer = document.getElementById('choices-container');
const progressFill = document.getElementById('progress-fill');

const endingTitle = document.getElementById('ending-title');
const endingText = document.getElementById('ending-text');

let currentNode = 'start';

// 綁定按紐事件
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);

function switchScreen(screenToShow) {
    // 隱藏所有畫面
    homeScreen.classList.remove('active');
    storyScreen.classList.remove('active');
    endingScreen.classList.remove('active');
    
    // 顯示指定畫面
    screenToShow.classList.add('active');
}

function startGame() {
    currentNode = 'start';
    progressFill.style.width = '0%';
    renderNode(currentNode);
    switchScreen(storyScreen);
}

function renderNode(nodeId) {
    const node = storyData[nodeId];
    
    if (node.isEnding) {
        showEnding(node);
        return;
    }

    // 重置動畫，讓切換選項時有「淡入」的效果
    storyScreen.classList.remove('fade-effect');
    void storyScreen.offsetWidth; // 觸發重繪 (Reflow)
    storyScreen.classList.add('fade-effect');

    // 更新故事情境
    storyTitle.textContent = node.title;
    storyText.textContent = node.text;
    progressFill.style.width = `${node.progress}%`;
    
    // 清空並重新產生選項按鈕
    choicesContainer.innerHTML = '';
    
    node.choices.forEach(choice => {
        const button = document.createElement('button');
        button.className = 'btn choice-btn';
        button.textContent = choice.text;
        
        button.addEventListener('click', () => {
            renderNode(choice.target);
        });
        
        choicesContainer.appendChild(button);
    });
}

function showEnding(node) {
    switchScreen(endingScreen);
    
    // 重置動畫
    endingScreen.classList.remove('fade-effect');
    void endingScreen.offsetWidth; 
    endingScreen.classList.add('fade-effect');

    endingTitle.textContent = node.title;
    endingText.textContent = node.text;
    progressFill.style.width = '100%';
}
