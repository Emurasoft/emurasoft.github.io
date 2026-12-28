# 대문자와 소문자를 변환하려면

1. 텍스트를 선택합니다.
2. **변환** 메뉴에서 다음 명령 중 하나를 선택합니다.

| 명령 | Windows | Mac | 예 |
| --- | --- | --- | --- |
| [**대문자로**](../../cmd/convert/make_upper) | **Ctrl+Shift+U** | **⇧⌘U** | NEW YORK CITY |
| [**소문자로**](../../cmd/convert/make_lower) | **Ctrl+U** | **⌘U** | new york city |
| [**첫 글자를 대문자로**](../../cmd/convert/capitalize) | | | New York City |

## 일부 단어만 변환하려면

정규식을 사용하여 [바꾸기](../search/search_replace)를 합니다. **바꿀 내용**에서 `\U`는 그 뒤를 대문자로, `\L`은 그 뒤를 소문자로 바꿉니다. [정규식 검색 예시](../search/search_reg_exp_ex)를 참조하십시오.

## 참조

- [전각 문자와 반각 문자를 변환하려면](edit_width)
