# 첫 글자를 대문자로 명령

## 요약

선택 영역 내 각 단어의 첫 글자를 대문자로 바꿉니다.

## 설명

선택 영역에서 각 단어의 첫 글자를 대문자로 변환하고 나머지 글자를 소문자로 변환합니다.

선택 영역이 없으면 EmEditor가 문서 전체를 선택할지 묻습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **첫 글자를 대문자로**
- [모든 명령](../tools/all_commands): **변환** \> **첫 글자를 대문자로**
- 도구 모음: ![단어 첫 글자 대문자](../../images/capitalize.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_CAPITALIZE (4381)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.ChangeCase(eeCaseCapitalize);
```

### \[VBScript\]

```vbscript
document.selection.ChangeCase eeCaseCapitalize
```
