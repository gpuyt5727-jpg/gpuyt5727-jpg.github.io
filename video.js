  document.getElementById('loadbtn').addEventListener('click', () => {
    const input = document.getElementById('video-id').value.trim();
    const errorMsg = document.getElementById('errorMsg');
    const container = document.getElementById('playerCon');

    // リセット
    errorMsg.textContent = '';
    container.innerHTML = '';
    let embedURL = '';
    if (/^[a-zA-Z0-9_-]{11}$/.test(input)){
      embedURL = `https://www.youtube.com/embed/${input}?controls=1&rel=0`;
    } else if (/^(sm|so|nm)\d+$/.test(input)){
      embedURL = `https://embed.nicovideo.jp/watch/${input}`
    } else
    {
      errorMsg.textContent = '正しいYouTubeの動画ID（11文字）を入力してください。';
      return;
    }

    // iframe要素を作成
    const iframe = document.createElement('iframe');
    iframe.src = embedURL;
    iframe.width = '560';
    iframe.height = '315';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin'; // エラー153対策
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.style.border = '0';

    // 3. 画面に表示
    container.appendChild(iframe);
  });
