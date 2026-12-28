# 코드 완성 등 소스 코드 작성에 도움이 되는 기능을 사용하려면 {{win}}

언어 서버는 프로그래밍 언어를 이해하는 프로그램입니다. 언어 서버를 사용하면 EmEditor가 이름을 제안하고, 이름에 대한 정보를 표시하고, 이름이 정의된 위치로 이동할 수 있습니다. {{pro}}

HTML, CSS, JSON, JavaScript, Perl용 서버는 EmEditor에 포함되어 있습니다.

1. 소스 파일을 엽니다.
2. **도구** 메뉴에서 [**현재 구성 속성**](../../cmd/tools/customize)을 선택하고 [**언어 서버** 페이지](../../dlg/properties/language_server/index)를 엽니다.
3. **언어 서버 프로토콜 활성**을 선택합니다.
4. **문서 유형** 목록에서 언어를 선택합니다.
5. **완성 목록 표시**와 **호버 도구 설명 표시**를 선택하고 **확인**을 클릭합니다.

HTML, CSS, JSON, JavaScript, Perl 파일에서는 이러한 옵션이 처음부터 선택되어 있습니다.

C/C++ 및 Python의 경우 먼저 서버를 설치합니다. [**언어 서버** 페이지](../../dlg/properties/language_server/index)를 참조하십시오.

## 할 수 있는 작업

- 이름에 대한 정보를 보려면 마우스 포인터로 이름을 가리킵니다.
- 이름이 정의된 위치로 이동하려면 이름을 마우스 오른쪽 버튼으로 클릭하고 [**정의로 이동**](../../cmd/search/go_to_definition)을 선택합니다.
- 문서에서 이름을 찾으려면 **Ctrl+Shift+S**를 누르고 이름의 일부를 입력합니다.
- 선택한 줄의 서식을 지정하려면 **변환** 메뉴에서 [**서식**](../../cmd/convert/format_selection)을 선택합니다. 모든 서버가 이 기능을 지원하지는 않습니다.

## 소스 코드의 오류를 찾으려면

1. 같은 속성에서 [**구문 검사** 페이지](../../dlg/properties/validation/index)를 엽니다.
2. **구문 검사 사용**을 선택하고 **문서 종류**를 선택합니다.

EmEditor가 각 오류 아래에 빨간색 물결선을 표시합니다. 오류를 목록으로 보려면 **보기** 메뉴에서 [**구문 검사기**](../../cmd/view/toggle_validation_bar)를 선택합니다.

## 언어 서버가 없으면

[단어 완성 플러그 인](../plugin/plugin_wordcomplete)은 문서에 있는 단어와 언어의 키워드를 제안합니다.

## 참조

- [줄을 주석으로 처리하려면](../edit/edit_comment)
- [지정한 단어를 강조 표시하려면](usage_hilite)
- [JSON 및 기타 소스 코드의 서식을 지정하려면](../edit/edit_format)
- [소스 코드에서 함수로 이동하려면](../search/search_symbols)
- [CSV, JSON 등의 파일에서 오류를 찾으려면](../edit/edit_syntax_check)
