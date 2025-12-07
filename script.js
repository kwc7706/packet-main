// 1. 화면 전환 기능 (로그인 <-> 회원가입)
const loginBox = document.getElementById('login-box')
const signupBox = document.getElementById('signup-box')

function showSignup() {
  // 로그인 박스는 왼쪽으로 숨기고 투명하게
  loginBox.style.transform = 'translateX(-50px)'
  loginBox.style.opacity = '0'
  loginBox.style.visibility = 'hidden'

  // 회원가입 박스는 제자리로 오고 보이게
  signupBox.style.transform = 'translateX(0)'
  signupBox.style.opacity = '1'
  signupBox.style.visibility = 'visible'
}

function showLogin() {
  // 반대로 실행
  signupBox.style.transform = 'translateX(50px)'
  signupBox.style.opacity = '0'
  signupBox.style.visibility = 'hidden'

  loginBox.style.transform = 'translateX(0)'
  loginBox.style.opacity = '1'
  loginBox.style.visibility = 'visible'
}

// 2. [NEW] 비밀번호 안전도 검사 (정보보호학과 기능!)
function checkPasswordStrength() {
  const pw = document.getElementById('new-pw').value
  const msg = document.getElementById('pw-msg')

  if (pw.length === 0) {
    msg.textContent = ''
    msg.style.color = '#888'
    return
  }

  // 간단한 보안 로직: 길이와 특수문자 포함 여부 체크
  if (pw.length < 4) {
    msg.textContent = '⚠️ 너무 짧습니다 (취약)'
    msg.style.color = 'red'
  } else if (pw.length < 8) {
    msg.textContent = '⚠️ 보통입니다'
    msg.style.color = 'orange'
  } else if (pw.includes('!') || pw.includes('@') || pw.includes('#')) {
    msg.textContent = '✅ 아주 안전합니다! (강력)'
    msg.style.color = '#00ff88' // 형광 초록
  } else {
    msg.textContent = '✅ 사용 가능합니다'
    msg.style.color = '#00ccff'
  }
}

// 3. 버튼 클릭 동작 (알림창)
function loginAction() {
  const id = document.getElementById('login-id').value
  if (id === '92550130') {
    alert('학생(92550130) 인증 성공! 관리자 페이지로 이동합니다.')
  } else {
    alert('로그인 정보를 확인해주세요.')
  }
}

function signupAction() {
  alert('회원가입 정보가 전송되었습니다.\n(DB 연결이 필요합니다)')
  showLogin() // 가입 후 로그인 화면으로 자동 이동
}
