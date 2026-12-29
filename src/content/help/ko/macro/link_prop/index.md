# LinkProp 개체

이 개체에는 **구성 속성**의 [**링크** 페이지](../../dlg/properties/link/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Link`](../config/link) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`DBCharURL`](dbc_har_url) | 웹 주소와 전자 메일 주소에 전각 문자를 허용할지 여부를 지정합니다. |
| [`DoubleClickOnly`](double_click_only) | 한 번 클릭으로는 링크와 다른 활성 문자열이 열리지 않게 할지 여부를 지정합니다. |
| [`KanaURL`](kana_url) | 웹 주소와 전자 메일 주소에 반각 가타카나와 같이 ASCII가 아닌 반각 문자를 허용할지 여부를 지정합니다. |
| [`URLCharacters`](url_characters) | 웹 주소와 전자 메일 주소에 사용할 수 있는 문자를 지정합니다. |
| [`URLCharactersNotEnd`](url_characters_not_end) | 웹 주소와 전자 메일 주소의 끝에 올 수 없는 문자를 지정합니다. |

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
