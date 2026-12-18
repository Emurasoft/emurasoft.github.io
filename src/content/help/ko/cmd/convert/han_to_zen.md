# 전각 명령

## 요약

반각 문자를 전각 문자로 변환합니다.

## 설명

선택한 모든 반각 문자를 전각 문자로 변환합니다. 전각 문자는 일반적으로 동아시아 언어 글꼴에 포함되어 있습니다.

선택 영역이 없으면 EmEditor가 문서 전체를 선택할지 묻습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **전각**
- [모든 명령](../tools/all_commands): **변환** \> **전각**
- 도구 모음: ![전각](../../images/han_to_zen.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_HAN_TO_ZEN (4152)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.ChangeWidth(eeWidthFullWidth | eeWidthAllTypes);
```

### \[VBScript\]

```vbscript
document.selection.ChangeWidth eeWidthFullWidth Or eeWidthAllTypes
```

## 참고

이 명령은 [**반각/전각 변환** 대화 상자](../../dlg/convert/index)에서 **옵션을 기본값으로 설정** 버튼으로 저장한 옵션도 적용합니다. 위의 매크로는 전달한 플래그만 적용합니다. 해당 옵션을 적용하려면 `eeWidthJapaneseYen`, `eeWidthKoreanWon`, `eeWidthRightSingleQuotation` 또는 `eeWidthRightDoubleQuotation`을 추가하십시오.
