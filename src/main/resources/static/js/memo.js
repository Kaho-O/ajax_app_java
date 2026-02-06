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
  });
};

window.addEventListener('load',post);