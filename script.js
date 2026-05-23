// 密码登录
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // 简单的表单验证
    if (!username || !password) {
        alert('请输入用户名和密码');
        return;
    }
    
    // 模拟登录请求
    console.log('登录信息:', {
        username,
        password,
        remember
    });
    
    // 模拟登录成功
    alert('登录成功！');
    // 跳转到主页面
    window.location.href = 'main.html';
});

// 无密码登录
document.getElementById('no-password-login').addEventListener('click', function() {
    const username = document.getElementById('username').value;
    
    // 简单的表单验证
    if (!username) {
        alert('请输入用户名');
        return;
    }
    
    // 模拟无密码登录请求
    console.log('无密码登录信息:', {
        username
    });
    
    // 模拟登录成功
    alert('无密码登录成功！');
    // 跳转到主页面
    window.location.href = 'main.html';
});