# 새 구문 파일을 만들려면

구문 파일(`.esy`)에는 프로그래밍 언어의 키워드와 색이 들어 있습니다. EmEditor가 모르는 언어를 위해, 또는 키워드를 다른 사람과 공유하기 위해 구문 파일을 만듭니다.

1. Perl처럼 원하는 언어와 비슷한 언어의 [구성](config_select)을 선택합니다.
2. **도구** 메뉴에서 [**현재 구성 속성**](../../cmd/tools/customize)을 선택하고 [**강조 표시 (1)** 페이지](../../dlg/properties/highlight1/index)를 엽니다.
3. **내보내기**를 클릭하고 새 이름으로 파일을 저장합니다.
4. EmEditor에서 파일을 열고 옵션과 키워드를 변경한 다음 파일을 저장합니다.
5. 해당 언어의 [구성을 만듭니다](config_new).
6. 새 구성의 속성에서 **강조 표시 (1)** 페이지를 열고 **가져오기**를 클릭한 다음 파일을 선택합니다.

## 언어의 옵션

각 옵션은 파일의 시작 부분에 한 줄에 하나씩 씁니다.

| 옵션 | 값 |
| --- | --- |
| `#Highlight=` | 키워드를 색으로 표시하려면 `on`, 그렇지 않으면 `off` |
| `#BeginTag=`, `#EndTag=` | HTML의 `<` 및 `>`와 같이 태그를 둘러싸는 문자 |
| `#CommentBegin=`, `#CommentEnd=` | C++의 `/*` 및 `*/`와 같이 주석을 둘러싸는 기호 |
| `#LineComment1=`, `#LineComment2=` | C++의 `//`와 같이 줄의 끝까지 이어지는 주석을 시작하는 기호 |
| `#SingleQuote=`, `#DoubleQuote=` | 작은따옴표나 큰따옴표로 묶인 문자열을 색으로 표시하려면 `on`, 그렇지 않으면 `off` |
| `#ContinueQuote=` | 문자열이 다음 줄로 이어질 수 있으면 `on`, 그렇지 않으면 `off` |
| `#Escape=` | `\`와 같이 따옴표를 문자열의 일부로 쓸 수 있게 하는 문자 |
| `#ScriptBegin=`, `#ScriptEnd=` | PHP의 `<?` 및 `?>`와 같이 스크립트를 둘러싸는 기호 |
| `#SpecialSyntax=` | 스크립트 태그가 있는 웹 페이지는 `HTML`, PHP 및 JSP는 `HTML-Embedded`, Markdown은 `Markdown`, 그 외에는 `off` |
| `#HighlightBraces=` | 짝이 맞는 괄호를 강조 표시하려면 `on`, 그렇지 않으면 `off` |

이 옵션은 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)의 옵션과 같습니다.

## 키워드

각 키워드를 한 줄에 하나씩 씁니다. `#Keyword` 줄은 그 아래에 있는 모든 키워드의 옵션을 설정합니다.

```text
#Keyword color=1,word=on
if
else
#Keyword color=2,word=on,case=on
String
```

| 옵션 | 값 |
| --- | --- |
| `color` | 색 번호. 색을 보려면 속성의 [**디스플레이** 페이지](../../dlg/properties/display/index)를 열고 목록에서 **강조 표시 (1)** 및 그다음 항목을 찾습니다. |
| `word` | 전체 단어만 강조 표시하려면 `on` |
| `case` | 대문자와 소문자를 구분하려면 `on` |
| `rightall` | 키워드 오른쪽의 텍스트도 강조 표시하려면 `on` |
| `rightall2` | `rightall`과 같지만 색이 창의 가장자리까지 이어집니다. |
| `insidetag` | 태그 안에서만 키워드를 강조 표시하려면 `on` |
| `regexp` | 키워드가 [정규식](../search/search_regexp)이면 `on` |

키워드에 `#`, `;` 또는 `^`가 있으면 이 문자 앞에 `^`를 입력합니다.

## 참조

- [지정한 단어를 강조 표시하려면](usage_hilite)
- [새 구성을 만들려면](config_new)
