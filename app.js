// 省份列表
const PROVINCES = [
    "北京", "天津", "上海", "重庆", "河北", "山西", "辽宁", "吉林", "黑龙江",
    "江苏", "浙江", "安徽", "福建", "江西", "山东", "河南", "湖北", "湖南",
    "广东", "海南", "四川", "贵州", "云南", "陕西", "甘肃", "青海", "内蒙古",
    "广西", "西藏", "宁夏", "新疆", "香港", "澳门", "台湾", "国外"
];

// 挑战等级
const LEVELS = ["入门级", "进阶级", "挑战级", "地狱级"];

// 等级对应的分数
const LEVEL_SCORES = {
    "入门级": 10,
    "进阶级": 20,
    "挑战级": 30,
    "地狱级": 50
};

// 初始化数据
function initData() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
    if (!localStorage.getItem('shareRecords')) {
        localStorage.setItem('shareRecords', JSON.stringify([]));
    }
    if (!localStorage.getItem('saveRecords')) {
        localStorage.setItem('saveRecords', JSON.stringify([]));
    }
    if (!localStorage.getItem('rankClickRecords')) {
        localStorage.setItem('rankClickRecords', JSON.stringify([]));
    }
}

// 获取用户数据
function getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
}

// 保存用户数据
function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

// 获取分享记录
function getShareRecords() {
    return JSON.parse(localStorage.getItem('shareRecords') || '[]');
}

// 保存分享记录
function saveShareRecords(records) {
    localStorage.setItem('shareRecords', JSON.stringify(records));
}

// 获取保存记录
function getSaveRecords() {
    return JSON.parse(localStorage.getItem('saveRecords') || '[]');
}

// 保存保存记录
function saveSaveRecords(records) {
    localStorage.setItem('saveRecords', JSON.stringify(records));
}

// 获取排行榜点击记录
function getRankClickRecords() {
    return JSON.parse(localStorage.getItem('rankClickRecords') || '[]');
}

// 保存排行榜点击记录
function saveRankClickRecords(records) {
    localStorage.setItem('rankClickRecords', JSON.stringify(records));
}

// 页面导航
function navigateTo(page) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    
    // 显示目标页面
    const targetPage = document.getElementById(`page-${page}`);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // 根据页面类型加载数据
        if (page === 'home') {
            loadHomeData();
        } else if (page === 'personal-rank') {
            loadPersonalRank();
        } else if (page === 'hometown-rank') {
            loadHometownRank();
        } else if (page === 'admin') {
            loadStats();
        }
    }
    
    // 滚动到顶部
    window.scrollTo(0, 0);
}

// 加载首页数据
function loadHomeData() {
    const users = getUsers();
    
    // 更新总人数
    document.getElementById('total-count').textContent = users.length;
    
    // 计算家乡排行榜
    const provinceMap = {};
    users.forEach(user => {
        const province = user.province || '未知';
        if (!provinceMap[province]) {
            provinceMap[province] = 0;
        }
        provinceMap[province] += user.score;
    });
    
    const provinceList = Object.keys(provinceMap).map(province => ({
        name: province,
        score: provinceMap[province]
    })).sort((a, b) => b.score - a.score).slice(0, 3);
    
    // 渲染家乡排行榜
    const topProvincesList = document.getElementById('top-provinces-list');
    topProvincesList.innerHTML = provinceList.map((item, index) => `
        <div class="rank-item">
            <div style="display: flex; align-items: center;">
                <div class="rank-badge rank-badge-${index + 1}">${index + 1}</div>
                <div class="player-info">
                    <div class="player-name">${item.name}</div>
                    <div class="player-detail">省份</div>
                </div>
            </div>
            <div class="player-score">
                <div class="score-number">${item.score}</div>
                <div class="score-label">积分</div>
            </div>
        </div>
    `).join('');
    
    // 计算个人排行榜
    const userList = [...users].sort((a, b) => b.score - a.score).slice(0, 3);
    
    // 渲染个人排行榜
    const topUsersList = document.getElementById('top-users-list');
    topUsersList.innerHTML = userList.map((item, index) => `
        <div class="rank-item">
            <div style="display: flex; align-items: center;">
                <div class="rank-badge-circle rank-badge-circle-${index + 1}">${index + 1}</div>
                <div class="player-info">
                    <div class="player-name">${item.nickname}</div>
                    <div class="player-detail">${item.province}</div>
                </div>
            </div>
            <div class="player-score">
                <div class="score-number">${item.score}</div>
            </div>
        </div>
    `).join('');
}

// 加载个人排行榜
function loadPersonalRank() {
    const users = getUsers();
    const sortedUsers = [...users].sort((a, b) => b.score - a.score);
    
    const rankList = document.getElementById('personal-rank-list');
    rankList.innerHTML = sortedUsers.map((user, index) => `
        <div class="rank-table-item">
            <div class="rank-table-rank">${index + 1}</div>
            <div class="rank-table-player">
                <div class="rank-table-name">${user.nickname}</div>
                <div class="rank-table-detail">${user.province} · ${user.level}</div>
            </div>
            <div class="rank-table-score">${user.score}</div>
        </div>
    `).join('');
    
    // 记录排行榜点击
    addRankClickRecord('ultimate');
}

// 加载家乡排行榜
function loadHometownRank() {
    const users = getUsers();
    
    // 计算各省总分
    const provinceMap = {};
    PROVINCES.forEach(province => {
        provinceMap[province] = 0;
    });
    
    users.forEach(user => {
        const province = user.province || '未知';
        if (provinceMap[province] !== undefined) {
            provinceMap[province] += user.score;
        }
    });
    
    const provinceList = Object.keys(provinceMap).map(province => ({
        name: province,
        score: provinceMap[province]
    })).sort((a, b) => b.score - a.score);
    
    const rankList = document.getElementById('hometown-rank-list');
    rankList.innerHTML = provinceList.map((item, index) => `
        <div class="rank-table-item">
            <div class="rank-table-rank">${index + 1}</div>
            <div class="rank-table-player">
                <div class="rank-table-name">${item.name}</div>
                <div class="rank-table-detail">省份</div>
            </div>
            <div class="rank-table-score">${item.score}</div>
        </div>
    `).join('');
    
    // 记录排行榜点击
    addRankClickRecord('hometown');
}

// 提交注册
function submitRegister() {
    const nickname = document.getElementById('nickname').value.trim();
    const province = document.getElementById('province').value;
    const level = document.getElementById('level').value;
    
    if (!nickname) {
        alert('请输入昵称');
        return;
    }
    
    if (!province) {
        alert('请选择家乡');
        return;
    }
    
    if (!level) {
        alert('请选择挑战等级');
        return;
    }
    
    const users = getUsers();
    const newUser = {
        id: Date.now(),
        nickname: nickname,
        province: province,
        level: level,
        score: LEVEL_SCORES[level] || 0,
        createTime: new Date().toISOString()
    };
    
    users.push(newUser);
    saveUsers(users);
    
    alert('报名成功！');
    
    // 清空表单
    document.getElementById('nickname').value = '';
    document.getElementById('province').value = '';
    document.getElementById('level').value = '';
    
    // 返回首页
    navigateTo('home');
}

// 添加分享记录
function addShareRecord(type) {
    const records = getShareRecords();
    records.push({
        type: type,
        timestamp: Date.now()
    });
    saveShareRecords(records);
}

// 添加保存记录
function addSaveRecord() {
    const records = getSaveRecords();
    records.push({
        timestamp: Date.now()
    });
    saveSaveRecords(records);
}

// 添加排行榜点击记录
function addRankClickRecord(rankType) {
    const records = getRankClickRecords();
    records.push({
        rankType: rankType,
        timestamp: Date.now()
    });
    saveRankClickRecords(records);
}

// 加载统计数据
function loadStats() {
    const shareRecords = getShareRecords();
    const saveRecords = getSaveRecords();
    const rankClickRecords = getRankClickRecords();
    
    // 计算分享统计
    const shareTotal = shareRecords.length;
    const shareFriends = shareRecords.filter(r => r.type === 'friend').length;
    const shareMoments = shareRecords.filter(r => r.type === 'moments').length;
    
    // 计算保存统计
    const saveTotal = saveRecords.length;
    
    // 计算排行榜点击统计
    const rankClickTotal = rankClickRecords.length;
    const rankClickHometown = rankClickRecords.filter(r => r.rankType === 'hometown').length;
    const rankClickUltimate = rankClickRecords.filter(r => r.rankType === 'ultimate').length;
    
    // 更新UI
    document.getElementById('share-total').textContent = shareTotal;
    document.getElementById('share-friends').textContent = shareFriends;
    document.getElementById('share-moments').textContent = shareMoments;
    document.getElementById('save-total').textContent = saveTotal;
    document.getElementById('rank-click-total').textContent = rankClickTotal;
    document.getElementById('rank-click-hometown').textContent = rankClickHometown;
    document.getElementById('rank-click-ultimate').textContent = rankClickUltimate;
}

// 初始化省份选择器
function initProvinceSelect() {
    const provinceSelect = document.getElementById('province');
    if (provinceSelect) {
        provinceSelect.innerHTML = '<option value="">点击选择省份</option>' + 
            PROVINCES.map(province => `<option value="${province}">${province}</option>`).join('');
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 初始化数据
    initData();
    
    // 初始化省份选择器
    initProvinceSelect();
    
    // 加载首页数据
    loadHomeData();
    
    // 添加一些测试数据（仅用于演示）
    addDemoData();
});

// 添加演示数据
function addDemoData() {
    const users = getUsers();
    if (users.length === 0) {
        const demoUsers = [
            { id: 1, nickname: '辣味王者', province: '四川', level: '地狱级', score: 50, createTime: new Date().toISOString() },
            { id: 2, nickname: '湖南辣妹子', province: '湖南', level: '挑战级', score: 30, createTime: new Date().toISOString() },
            { id: 3, nickname: '重庆火锅王', province: '重庆', level: '挑战级', score: 30, createTime: new Date().toISOString() },
            { id: 4, nickname: '广东吃货', province: '广东', level: '进阶级', score: 20, createTime: new Date().toISOString() },
            { id: 5, nickname: '北京辣友', province: '北京', level: '进阶级', score: 20, createTime: new Date().toISOString() },
            { id: 6, nickname: '上海小辣', province: '上海', level: '入门级', score: 10, createTime: new Date().toISOString() },
            { id: 7, nickname: '浙江辣味', province: '浙江', level: '入门级', score: 10, createTime: new Date().toISOString() },
            { id: 8, nickname: '江苏挑战者', province: '江苏', level: '进阶级', score: 20, createTime: new Date().toISOString() }
        ];
        saveUsers(demoUsers);
        loadHomeData();
    }
}
