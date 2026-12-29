# 다른 사람과 매크로 공유 (튜토리얼)

매크로는 텍스트 파일이므로 다른 사람에게 보내거나 다른 PC에 복사할 수 있습니다. 매크로를 실행하려면 받는 사람에게 EmEditor Professional이 필요합니다.

## 공유하기 전에

- **엔진을 선택합니다.** PC마다 기본 엔진이 다를 수 있습니다. 맨 위에 `#language = "V8"` 또는 `#language = "JScript"`를 쓰십시오. [JScript와 V8 (기능)](../features/engines)을 참조하십시오.
- **필요한 파일을 모두 포함합니다.** [`#include`](../directive/include) 및 [`#icon`](../directive/icon)에 지정한 파일도 보내십시오. 매크로에 폴더 없이 파일 이름만 쓰여 있으면 파일을 매크로와 같은 폴더에 두십시오.
- **자신의 경로를 쓰지 않습니다.** `C:\\Users\\...`는 PC마다 다릅니다. 다음 매크로는 매크로와 같은 폴더에 있는 파일을 엽니다.

```javascript
strFolder = ScriptFullName.substr( 0, ScriptFullName.length - ScriptName.length );
editor.OpenFile( strFolder + "list.txt", 0, eeOpenAllowNewWindow );
```

- **버전을 확인합니다.** 새 메서드는 이전 버전에 없습니다. 다음 매크로는 EmEditor의 버전이 너무 낮으면 중지합니다.

```javascript
n = parseFloat( editor.Version );
if( n < 25 ) {
	alert( "이 매크로를 실행하려면 EmEditor 25 이상이 필요합니다." );
	Quit();
}
```

- 한글과 같이 ASCII가 아닌 문자가 있으면 **서명(BOM)이 있는 UTF-8로 저장합니다**.
- **비밀 정보를 제거합니다.** 매크로에 암호나 API 키를 남겨 두지 마십시오.
- **매크로의 기능을 씁니다.** 맨 위에 주석을 쓰면 매크로가 무엇을 변경하는지 다른 사람이 알 수 있습니다.

```javascript
// 모든 줄 끝의 공백을 삭제합니다. 현재 문서에 적용됩니다.
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
```

## 다른 사람의 매크로를 사용하려면

매크로는 파일을 읽고, 변경하고, 삭제할 수 있습니다. 실행하기 전에 내용을 읽고, 신뢰할 수 있는 매크로만 실행하십시오. 그런 다음 [매크로 파일을 실행하려면](../../howto/macro/macro_run)의 단계를 따르십시오.

## Windows와 Mac에서 사용하려면

많은 매크로는 양쪽에서 모두 실행됩니다. 차이점은 [Mac의 매크로](../../howto/mac/mac_macros)를 참조하십시오.

## 참조

- [여러 매크로에서 같은 코드 사용 (튜토리얼)](tutorial_include)
- [매크로용 도구 모음 버튼 만들기 (튜토리얼)](tutorial_toolbar)
