# 웹에서 단어를 검색하려면

커서 위치의 단어를 웹에서 검색하는 버튼을 추가할 수 있습니다. 결과는 웹 브라우저에서 열립니다.

## 도구를 추가하려면

1. **도구** 메뉴에서 **외부 도구**를 선택하고 [**도구 사용자 지정**](../../cmd/tools/customize_tools)을 선택합니다.
2. **새로 만들기**를 클릭합니다.
3. **제목**에 "웹 검색"과 같은 이름을 입력합니다.
4. **명령**에 다음 주소 중 하나를 입력합니다.

| 사이트 | **명령** |
| --- | --- |
| Google | `https://www.google.com/search?q=$(CurText)` |
| Bing | `https://www.bing.com/search?q=$(CurText)` |
| Wikipedia | `https://ko.wikipedia.org/w/index.php?search=$(CurText)` |

5. **확인**을 클릭합니다.

`$(CurText)`는 선택한 텍스트입니다. 텍스트를 선택하지 않았으면 커서 위치의 단어입니다.

## 검색하려면

1. 단어를 클릭하거나 여러 단어를 선택합니다.
2. **도구** 메뉴에서 **외부 도구**를 선택하고 추가한 도구의 이름을 선택합니다.

버튼을 사용하려면 **보기** 메뉴에서 **도구 모음**을 선택하고 [**도구**](../../cmd/view/show_tools_bar)를 선택합니다. 도구에 [바로 가기 키](../customize/usage_keyboard)를 지정할 수도 있습니다.

## EmEditor 안에서 검색하려면

1. **보기** 메뉴에서 [**웹 브라우저**](../../cmd/view/view_web)를 선택합니다. {{pro}}
2. 주소 표시줄에 검색할 단어를 입력하고 **Enter** 키를 누릅니다.

다른 검색 사이트를 사용하려면 **사용자 지정** 대화 상자의 [**웹 브라우저** 페이지](../../dlg/customize/web/index)에서 **검색**을 변경합니다.

## 참조

- [외부 도구를 사용하려면](../customize/tools_external)
- [문서의 링크를 열려면](../view/view_link)
- [AI와 채팅 플러그 인을 사용하려면](../plugin/plugin_chat_with_ai)
