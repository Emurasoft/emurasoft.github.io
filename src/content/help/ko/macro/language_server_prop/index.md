# LanguageServerProp 개체

이 개체에는 **구성 속성**의 [**언어 서버** 페이지](../../dlg/properties/language_server/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`LanguageServer`](../config/language_server) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Enabled`](enabled) | 구성 속성의 [**언어 서버** 페이지](../../dlg/properties/language_server/index)에 있는 **언어 서버 프로토콜 활성** 체크 박스에 해당합니다. |
| [`ShowCompletionList`](show_completion_list) | 구성 속성의 [**언어 서버** 페이지](../../dlg/properties/language_server/index)에 있는 **완성 목록 표시** 체크 박스에 해당합니다. |
| [`ShowTooltip`](show_tooltip) | 구성 속성의 [**언어 서버** 페이지](../../dlg/properties/language_server/index)에 있는 **호버 도구 설명 표시** 체크 박스에 해당합니다. |
| [`Type`](type) | 구성 속성의 [**언어 서버** 페이지](../../dlg/properties/language_server/index)에 있는 **문서 유형** 드롭다운 목록 상자에 해당합니다. |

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
