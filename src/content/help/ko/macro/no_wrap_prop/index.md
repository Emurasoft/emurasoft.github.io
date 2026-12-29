# NoWrapProp 개체

이 개체에는 **구성 속성**의 [**줄 바꾸기 없음** 페이지](../../dlg/properties/no_wrap/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`NoWrap`](../config/no_wrap) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Enabled`](enabled) | 구성 속성의 [**줄 바꿈 없음** 페이지](../../dlg/properties/no_wrap/index)에 있는 **줄 바꿈 없는 단어 활성화** 체크 박스에 해당합니다. |
| [`List`](list) | [NoWrapList 컬렉션](../no_wrap_list/index)을 검색합니다. |

## 예시

### \[JavaScript\]

다음 예시는 줄 끝에서 나누지 않을 단어를 추가합니다.

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.NoWrap.List.Add( "New York", true );
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
enabled
list
```
