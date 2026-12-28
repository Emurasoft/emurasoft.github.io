# 매크로를 작성하려면

필요한 작업을 [기록](macro_record)할 수 없으면 매크로를 직접 작성할 수 있습니다. 매크로는 JavaScript로 작성한 작은 프로그램입니다. {{pro}}

1. 새 문서를 만들고 다음 줄을 입력합니다.

   ```javascript
   document.selection.Text = "Hello!";
   ```

2. `Hello.jsee`와 같이 확장명을 `.jsee`로 하여 파일을 저장합니다.
3. **매크로** 메뉴에서 [**이 파일 선택**](../../cmd/macros/macro_select_this)을 선택합니다.
4. 다른 문서로 이동하고 **매크로** 메뉴에서 [**실행**](../../cmd/macros/quick_macro_run)을 선택합니다.

매크로가 커서 위치에 "Hello!"를 입력합니다.

## 예시

다음 매크로는 선택한 텍스트의 앞뒤에 태그를 추가합니다.

```javascript
document.selection.Text = "<b>" + document.selection.Text + "</b>";
```

다음 매크로는 모든 "cat"을 "dog"로 바꾼 다음 여러 개의 공백을 하나로 바꿉니다.

```javascript
document.selection.Replace( "cat", "dog", eeFindReplaceCase | eeReplaceAll );
document.selection.Replace( " +", " ", eeFindReplaceRegExp | eeReplaceAll );
```

다음 매크로는 비어 있지 않은 각 줄에 하이픈을 추가합니다.

```javascript
nLines = document.GetLines();
for( y = 1; y <= nLines; y++ ) {
	if( document.GetLine( y ) != "" ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.Text = "- ";
	}
}
```

## 매크로 작성 방법을 배우려면

- 매크로를 기록하고 **매크로** 메뉴에서 [**편집**](../../cmd/macros/macro_edit)을 선택하면 매크로가 어떻게 작성되었는지 볼 수 있습니다.
- 이 도움말에 있는 각 [명령](../../cmd/index)의 페이지에는 매크로에서 명령을 실행하는 방법이 나와 있습니다.
- [자습서](../../macro/tutorial/index)와 [매크로 참조](../../macro/index)를 참조하십시오.

## 매크로에 오류가 있으면

EmEditor가 오류가 있는 줄의 번호를 표시합니다. 이 줄을 수정하고 매크로를 저장한 다음 다시 실행합니다.

## 참조

- [매크로 파일을 실행하려면](macro_run)
- [Mac의 매크로](../mac/mac_macros)
