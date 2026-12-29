# LinkProp 개체

이 개체에는 **구성 속성**의 [**링크** 페이지](../../dlg/properties/link/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Link`](../config/link) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`DBCharURL`](dbc_har_url) | 구성 속성의 [**링크** 페이지](../../dlg/properties/link/index)에 있는 **URI와 이메일 주소에 전각 유니코드 문자 포함 가능** 체크 박스에 해당합니다. |
| [`DoubleClickOnly`](double_click_only) | 구성 속성의 [**링크** 페이지](../../dlg/properties/link/index)에 있는 **더블 클릭만 사용** 체크 박스에 해당합니다. |
| [`KanaURL`](kana_url) | 구성 속성의 [**링크** 페이지](../../dlg/properties/link/index)에 있는 **URI와 이메일 주소에 반각 유니코드 문자 포함 가능** 체크 박스에 해당합니다. |
| [`URLCharacters`](url_characters) | 구성 속성의 [**링크** 페이지](../../dlg/properties/link/index)에 있는 **이 문자들을 인식** 텍스트 상자에 해당합니다. |
| [`URLCharactersNotEnd`](url_characters_not_end) | 구성 속성의 [**링크** 페이지](../../dlg/properties/link/index)에 있는 **끝에 허용되지 않는 문자** 텍스트 상자에 해당합니다. |

## 예시

### \[JavaScript\]

다음 예시는 두 번 클릭해야만 링크가 열리게 합니다.

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
dbc_har_url
double_click_only
kana_url
url_characters
url_characters_not_end
```
