# 이름, 아이콘 및 메뉴 텍스트 (튜토리얼)

클래스의 `enum`에 있는 상수는 플러그 인을 어떻게 표시할지 EmEditor에 알려 줍니다. 전체 목록은 [CETLFrame 멤버 변수](../member_variables/index)를 참조하십시오. {{win}}

## 텍스트

텍스트는 리소스 파일의 문자열입니다. 모든 곳에 같은 문자열을 사용할 수도 있고, 곳마다 다른 문자열을 사용할 수도 있습니다.

| 상수 | 텍스트가 표시되는 곳 |
| --- | --- |
| `_IDS_NAME` | **플러그 인 사용자 지정** 대화 상자의 목록 |
| `_IDS_MENU` | **플러그 인** 메뉴 |
| `_IDS_STATUS` | 상태 표시줄 및 도구 모음 버튼의 도구 설명 |
| `_IDS_VER` | **플러그 인 사용자 지정** 대화 상자의 버전 |

`_IDS_STATUS`의 문자열은 `\n`으로 구분하여 두 부분으로 나눌 수 있습니다. 첫 번째 부분은 상태 표시줄에, 두 번째 부분은 도구 설명에 표시됩니다.

```
STRINGTABLE
BEGIN
	IDS_NAME     "Word Marker"
	IDS_MENU     "&Mark Words"
	IDS_STATUS   "Marks the words of a list in the text.\nMark Words"
	IDS_VERSION  "1.2"
END
```

메뉴 텍스트의 `&`는 다음 글자에 밑줄을 표시합니다. 사용자는 이 글자의 키를 눌러 명령을 선택할 수 있습니다.

## 아이콘

`_IDB_`로 시작하는 상수는 도구 모음의 그림입니다. 16 x 16픽셀과 24 x 24픽셀의 그림이 있으며, 각각 일반 상태, 강조된 상태, 사용할 수 없는 상태의 그림이 있습니다. [첫 번째 플러그 인 (튜토리얼)](first_plugin)처럼 모두 같은 그림을 사용해도 됩니다. `_MASK_TRUE_COLOR`의 색은 투명해집니다.

그림이 나타나지 않으면 그림판에서 24비트 비트맵으로 다시 저장하십시오.

## 체크 표시

모음이 있는 플러그 인처럼 켜고 끄는 플러그 인은 현재 상태를 표시할 수 있습니다. `QueryStatus`에서 `*pbChecked`를 설정하십시오. `QueryStatus`가 FALSE를 반환하면 플러그 인이 흐리게 표시됩니다.

```cpp
BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = FALSE;
	return Editor_GetSelTypeEx( hwndView, 0 ) != SEL_TYPE_NONE;   // 텍스트가 선택되어 있을 때만 사용 가능
}
```

EmEditor는 이 함수를 자주 호출하므로 빨라야 합니다. EmEditor가 알 수 없는 이유로 상태가 변경되면 [`Editor_UpdateToolbar`](../macro/editor_updatetoolbar)를 호출하십시오.

## 참조

- [여러 언어로 텍스트 표시 (튜토리얼)](localized)
- [내보낼 함수](../exports/index)
