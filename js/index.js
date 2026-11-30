let isLoading = false;

function sendQuestion(){

    // 중복 요청 방지
    if(isLoading){
        return;
    }

    const question = document.querySelector("#question").value;
    const result = document.querySelector("#result");

    if(!question.trim()){
        result.innerText = "질문을 입력하세요.";
        return;
    }

    isLoading = true;
    result.innerText = "답변 생성 중...";

    // 보낼 객체 데이터
    const body = {
        "model": "k-exaone_v2.5",
        "messages": [
            {
                "role": "system",
                "content": "당신은 간결하고 정확하게 답변하는 기술 어시스턴트입니다. 한글로 답변하세요."
            },
            {
                "role": "user",
                "content": question
            }
        ],
        "max_tokens": 2048,
        "temperature": 0.7
    };

    // 통신 객체 생성
    let xhttp = new XMLHttpRequest();

    xhttp.open("POST", "http://127.0.0.1:3000/api/chat", true);

    xhttp.setRequestHeader("Content-Type", "application/json");

    // 응답 처리
    xhttp.onload = function(){

        console.log(xhttp.status);
        console.log(xhttp.responseText);

        let obj = JSON.parse(xhttp.responseText);

        if(xhttp.status == 200){

            console.log(obj.choices[0].message.content);

            result.innerText = obj.choices[0].message.content;

        }else{
            result.innerText = obj.error?.message || obj.error;
        }
    };

    xhttp.onerror = function(){
        result.innerText = "서버 연결 실패";
    };

    // 통신 완료 후 요청 가능 상태로 변경
    xhttp.onloadend = function(){
        isLoading = false;
    };

    xhttp.send(JSON.stringify(body));
}