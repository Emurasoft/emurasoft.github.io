# 매크로용 도구 모음 버튼 만들기 (튜토리얼)

[매크로 도구 모음](../../cmd/view/show_macros_bar)에는 **내 매크로**에 있는 매크로마다 버튼이 표시됩니다. 매크로의 맨 위에 몇 줄을 추가하면 버튼의 모양을 정할 수 있습니다.

```javascript
#title = "공백 제거"
#tooltip = "줄 끝의 공백을 삭제합니다"
#icon = "trim.ico"
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
```

- [`#title`](../directive/title)은 버튼에 표시되는 텍스트입니다. 빈 문자열을 지정하면 버튼에 아이콘만 표시됩니다.
- [`#tooltip`](../directive/tooltip)은 마우스 포인터를 버튼 위에 놓으면 나타나는 텍스트입니다.
- [`#icon`](../directive/icon)은 매크로의 폴더에 있는 아이콘 파일입니다.

이러한 줄은 매크로의 첫 부분에 있어야 합니다. 그 위에 주석을 쓰지 마십시오.

## 버튼을 표시하려면

1. 매크로를 [**내 매크로**](../../dlg/macro_customize/my_macros/index)에 추가합니다.
2. 매크로 도구 모음을 표시합니다. [도구 모음을 사용자 지정하려면](../../howto/view/view_toolbar)을 참조하십시오.

## 매크로가 켜져 있음을 표시하려면

매크로가 명령을 켜고 끄는 경우 버튼에 명령의 상태를 표시할 수 있습니다. [`#status`](../directive/status) 뒤에 명령의 ID를 씁니다.

```javascript
#status = 3979
#title = "자동 복사"
editor.ExecuteCommandByID( 3979 );
```
