# 필요한 줄만 표시하려면(필터)

**필터** 도구 모음에 문자열을 입력하면 그 문자열이 포함된 줄만 표시됩니다. 다른 줄은 숨겨질 뿐 삭제되지 않습니다.

필터를 사용하려면 EmEditor Professional이 필요합니다.

![Country 열에 Germany가 포함된 행만 표시한 CSV 파일](../../images/howto_filter.webp)

## 문서를 필터링하려면

1. **검색** 메뉴에서 [**필터**](../../cmd/search/focus_filter_bar)를 선택하거나 **Ctrl+Shift+D**(Mac에서는 **⇧⌘D**)를 누릅니다.
2. **필터** 상자에 문자열을 입력합니다. 입력하는 대로 결과가 바뀝니다. 빠른 보기 모드에서는 **Enter** 키를 눌러 필터를 시작합니다.
3. CSV 모드에서는 상자 옆의 목록에서 열을 선택하여 그 열만 검색할 수 있습니다.

문서로 돌아가려면 **Esc** 키를 누릅니다. 필터는 그대로 적용됩니다.

모든 줄을 다시 표시하려면 **필터** 도구 모음에서 ![중단](../../images/abort.webp) [**중단**](../../cmd/search/filterbar_abort)을 클릭합니다.

## 문서의 단어로 필터링하려면

단어를 선택하고 마우스 오른쪽 단추로 클릭한 다음, 다음 명령 중 하나를 선택합니다.

- [**필터**](../../cmd/edit/filter_word)는 그 단어가 포함된 줄만 표시합니다.
- [**필터 제외**](../../cmd/edit/filter_out_word)는 그 단어가 포함된 줄을 숨깁니다.
- [**열에서 필터링**](../../cmd/edit/filter_column) 및 [**열에서 필터 제외**](../../cmd/edit/filter_out_column)는 CSV 문서의 현재 열에서만 같은 작업을 수행합니다.

현재 필터에 조건을 추가하려면 **Shift** 키를 누른 채 명령을 선택합니다.

## 일치 조건을 변경하려면

**필터** 도구 모음의 다음 단추를 사용합니다.

| 단추 | 동작 |
| --- | --- |
| ![정규식 사용](../../images/find_reg_exp.webp) [**정규식 사용**](../../cmd/search/filterbar_reg_exp) | [정규식](search_regexp)으로 검색합니다. |
| ![번호 범위 사용](../../images/use_number_range.webp) [**번호 범위 사용**](../../cmd/search/filterbar_number_range) | [숫자, 날짜 또는 시간의 범위](number_range_syntax)로 검색합니다. 예를 들어 `[1000,]`는 1,000 이상과 일치합니다. |
| ![유사 일치](../../images/fuzzy.webp) [**유사 일치**](../../cmd/search/filterbar_fuzzy) | 조금 다른 문자열과도 일치합니다. |
| ![대/소문자 구분](../../images/find_case.webp) [**대/소문자 구분**](../../cmd/search/filterbar_case) | 대문자와 소문자를 구분합니다. |
| ![전체 문자열 일치](../../images/filterbar_whole_string.webp) [**전체 문자열 일치**](../../cmd/search/filterbar_whole_string) | 줄 전체 또는 선택한 열의 셀 전체가 문자열과 같은 경우에만 일치합니다. |
| ![네거티브](../../images/filterbar_negative.webp) [**네거티브**](../../cmd/search/filterbar_negative) | 일치하는 줄을 표시하는 대신 숨깁니다. |
| ![책갈피되어 있는 줄만](../../images/bookmarked_lines_only.webp) [**책갈피되어 있는 줄만**](../../cmd/search/filterbar_bookmarked_only) | 책갈피가 있는 줄만 표시합니다. |

## 일치하는 줄의 앞뒤 줄도 표시하려면

**필터** 도구 모음의 오른쪽 끝에서 일치하는 각 줄의 위와 아래에 추가로 표시할 줄 수를 선택합니다. 오류의 원인이 바로 앞줄에 있는 경우가 많은 로그 파일에서 유용합니다.

## 여러 조건을 조합하려면

1. **필터** 도구 모음에서 ![고급 필터](../../images/filterbar_advanced.webp) [**고급 필터**](../../cmd/search/filterbar_advanced)를 클릭합니다.
2. **추가**를 클릭하고 문자열을 입력한 다음 열과 옵션을 지정합니다. 조건마다 반복합니다.
3. 이 조건 또는 그 앞의 조건 중 하나와 일치하는 줄을 표시하려면 **이전 조건과 논리합(OR)** 을 선택합니다. 선택하지 않으면 둘 다 일치하는 줄만 표시됩니다.
4. **필터**를 클릭합니다.

조건은 위에서부터 차례로 조합됩니다. 모든 옵션은 [**고급 필터** 대화 상자](../../dlg/advanced_filter/index)를 참조하십시오.

예를 들어 다음 조건은 일본 또는 독일의 주문 중 1,000 이상인 주문을 표시합니다.

| 찾기 | 열 | 옵션 |
| --- | --- | --- |
| `Japan` | Country | |
| `Germany` | Country | **이전 조건과 논리합(OR)** |
| `[1000,]` | Total | **번호 범위** |

긴 문자열 목록으로 필터링하려면 한 줄에 하나씩 문자열을 적은 텍스트 파일을 저장한 다음, 파일 탐색기에서 대화 상자의 목록으로 파일을 끌어다 놓습니다.

## 필터링된 줄을 사용하려면

- 필터링된 줄을 새 문서로 복사하려면 **필터** 도구 모음에서 ![모든 줄 추출](../../images/extract_all.webp) 단추를 클릭하고 [**모든 줄 추출**](../../cmd/search/filterbar_extract)을 선택합니다. 일치하는 문자열만 복사하려면 [**일치하는 문자열 추출**](../../cmd/search/filterbar_extract_matches)을 선택합니다.
- 필터링된 줄에 책갈피를 설정하려면 ![모두 책갈피](../../images/bookmark_all.webp) [**모두 책갈피**](../../cmd/search/filterbar_bookmark)를 클릭합니다. 필터를 해제해도 책갈피는 남습니다.
- 필터링된 줄만 변경하려면 [**모두 바꾸기**](search_replace)를 사용하거나 줄을 편집합니다. 숨겨진 줄을 실수로 변경하지 않도록 줄을 추가, 삭제 또는 결합하는 변경은 기본적으로 차단됩니다. 허용하려면 ![여러 줄 변경 차단](../../images/blockmultilinechanges.webp) [**여러 줄 변경 차단**](../../cmd/search/filterbar_limit)을 끕니다.

## 팁

- 빠른 보기 모드에서는 대용량 파일을 필터링할 수 있지만, 필터가 적용된 동안에는 문서를 편집할 수 없습니다.
- **필터** 도구 모음을 표시하거나 숨기려면 **보기** \> **도구 모음** \> [**필터**](../../cmd/view/show_filter_bar)를 선택합니다.

## 참조

- [**검색** 명령](../../cmd/search/index)
- [텍스트 문자열을 찾으려면](search_find)
- [CSV 파일을 보고 편집하려면](../edit/edit_csv)
- [일치하는 모든 항목을 새 문서로 복사하려면](search_extract)
- [범위 안의 숫자나 날짜를 찾으려면](search_number)
