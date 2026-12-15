# 반각 명령

## 요약

전각 문자를 반각 문자로 변환합니다.

## 설명

선택한 모든 전각 문자를 반각 문자로 변환합니다. 전각 문자는 일반적으로 동아시아 언어 글꼴에 포함되어 있습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **반각**
- [모든 명령](../tools/all_commands): **변환** \> **반각**
- 도구 모음: ![반각](../../images/zen_to_han.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_ZEN_TO_HAN (4151)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.ChangeWidth(eeWidthHalfWidth \| eeWidthAllTypes);
```

### \[VBScript\]

```vbscript
document.selection.ChangeWidth eeWidthHalfWidth Or eeWidthAllTypes
```
