# 소문자로 명령

## 요약

선택 영역을 모두 소문자로 변환합니다.

## 설명

선택 영역을 모두 소문자로 변환합니다. 예를 들어 A는 a로, Ä는 ä로, Λ는 λ로 바뀝니다.

선택 영역이 없으면 EmEditor가 문서 전체를 선택할지 묻습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **소문자로**
- [모든 명령](../tools/all_commands): **변환** \> **소문자로**
- 도구 모음: ![소문자](../../images/make_lower.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+U
- 기본 바로 가기 키 (Mac): ⌘U

## 플러그인 명령 ID

```
EEID_MAKE_LOWER (4150)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.ChangeCase(eeCaseLowerCase);
```

### \[VBScript\]

```vbscript
document.selection.ChangeCase eeCaseLowerCase
```
