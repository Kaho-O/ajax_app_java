const buildHTML = (XHR) => {
  const item = XHR.response;
  const html = `
    <div class="post">
      <div class="post-date">
        投稿日時：${item.createdAt}
      </div>
      <div class="post-content">
        ${item.content}
      </div>
    </div>`;
  return html;
}

function post(){
  //リクエストを送信する処理
  const submit = document.getElementById("submit");
  submit.addEventListener('click',(e) => {        //e(文字はなんでもいい)はイベントオブジェクトで、イベント発生時の情報を持つ
    e.preventDefault();
    const form = document.getElementById("form"); //formの要素を取得
    const formData = new FormData(form);          //formの内容を取得
    const XHR = new XMLHttpRequest();             //XMLHttpRequestオブジェクトを生成
    XHR.open("POST","/posts",true)                //リクエストを初期化。非同期通信のためtrue
    XHR.responseType = "json";                    //サーバーからのレスポンスの形式を指定
    XHR.send(formData);
    XHR.onload = () =>{
      if (XHR.status != 200){
        alert(`Error ${XHR.status}: ${XHR.response.error}`);
        return null;                              //JavaScriptの処理から抜け出す
      };
      const list = document.getElementById("list");
      const formText = document.getElementById("content");
      list.insertAdjacentHTML("afterend",buildHTML(XHR));
      formText.value = "";
    };
  });
};

window.addEventListener('load',post);