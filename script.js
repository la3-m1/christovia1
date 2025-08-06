const audio = document.getElementById('audio');
const progress = document.getElementById('progress');
const playBtn = document.getElementById('playBtn');
const timeLeft = document.getElementById('time-left');
const volumeIndicator = document.getElementById('volume-indicator');

// زر التشغيل/الإيقاف
function togglePlay() {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = '⏸';
  } else {
    audio.pause();
    playBtn.innerHTML = '&#9654;'; // مثلث أبيض نقدر نتحكم بلونه
  }
}

// تقديم وتأخير
function forward() {
  audio.currentTime += 10;
}

function rewind() {
  audio.currentTime -= 10;
}

// تحديث الوقت وخط التقدم
audio.addEventListener('timeupdate', () => {
  const duration = audio.duration || 0;
  const current = audio.currentTime;
  const remaining = duration - current;
  const minutes = Math.floor(remaining / 60);
  const seconds = Math.floor(remaining % 60).toString().padStart(2, '0');
  timeLeft.textContent = `${minutes}:${seconds}`;
  progress.value = (current / duration) * 100 || 0;
});

// المستخدم يسحب المؤشر
progress.addEventListener('input', () => {
  const duration = audio.duration;
  if (duration) {
    audio.currentTime = (progress.value / 100) * duration;
  }
});

// عند نهاية الأغنية
audio.addEventListener('ended', () => {
  playBtn.textContent = '▶️';
});

// إظهار مؤشر الصوت
window.addEventListener('keydown', e => {
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    showVolumeIndicator();
  }
});

function showVolumeIndicator() {
  volumeIndicator.style.opacity = 1;
  clearTimeout(volumeIndicator.timeout);
  volumeIndicator.timeout = setTimeout(() => {
    volumeIndicator.style.opacity = 0;
  }, 1000);
}

// زر الصفحة الأولى
function startLove() {
  // تحميل الكتاب من نفس المجلد
  const link = document.createElement('a');
  link.href = 'You.pdf';
  link.download = 'You.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // انتقال ناعم للصفحة الثانية بعد التحميل
  setTimeout(() => {
    document.getElementById('firstPage').classList.add('hidden');
    document.getElementById('secondPage').classList.remove('hidden');
  }, 1200); // 1.2 ثانية انتقال هاديء
}
