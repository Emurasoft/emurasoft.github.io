# LanguageServerProp 개체

이 개체에는 **구성 속성**의 [**언어 서버** 페이지](../../dlg/properties/language_server/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`LanguageServer`](../config/language_server) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Enabled`](enabled) | 언어 서버를 사용할지 여부를 지정합니다. |
| [`ShowCompletionList`](show_completion_list) | 입력하는 동안 언어 서버가 제안하는 목록을 표시할지 여부를 지정합니다. |
| [`ShowTooltip`](show_tooltip) | 마우스 포인터가 단어 위에 있을 때 언어 서버의 도구 설명을 표시할지 여부를 지정합니다. |
| [`Type`](type) | EmEditor가 사용할 언어 서버를 지정합니다. |

## 예시

### \[JavaScript\]

다음 예시는 언어 서버를 끕니다.

```javascript
cfg = document.Config;
cfg.LanguageServer.Enabled = false;
cfg.Save();
```

## 버전

EmEditor Professional 버전 23.0 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
enabled
show_tooltip
show_completion_list
type
```
