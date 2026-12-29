# 여러 매크로에서 같은 코드 사용 (튜토리얼)

여러 매크로에서 같은 함수를 사용하면 함수를 한 파일에 쓰고 그 파일을 포함합니다.

다음 파일을 `library.js`로 저장합니다.

```javascript
function putQuotes( str ) {
	return "\"" + str + "\"";
}
```

같은 폴더에 다음 매크로를 저장합니다.

```javascript
#include "library.js"
document.selection.Text = putQuotes( document.selection.Text );
```

[`#include` 지시문](../directive/include)은 매크로의 맨 위에 있어야 합니다.

인터넷에서 구한 JavaScript 라이브러리도 포함할 수 있습니다. 많은 라이브러리에는 V8 엔진이 필요합니다.

```javascript
#language = "V8"
#include "library.min.js"
```

`import`를 사용하거나 Node.js가 필요한 라이브러리는 작동하지 않습니다. 신뢰할 수 있는 라이브러리만 포함하십시오.

매크로와 필요한 파일을 다른 사람에게 보내려면 [다른 사람과 매크로 공유 (튜토리얼)](tutorial_share)을 참조하십시오.
