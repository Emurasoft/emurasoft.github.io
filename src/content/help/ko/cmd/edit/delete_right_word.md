# 오른쪽 단어 삭제 명령

## 요약

현재 커서 위치의 오른쪽 단어를 삭제합니다.

## 설명

커서 위치에서 현재 줄의 다음 단어의 첫 문자까지 텍스트를 삭제합니다. 이 명령은 공백도 삭제합니다. 텍스트가 선택되어 있으면 이 명령은 선택 영역을 삭제합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **삭제** \> **오른쪽 단어 삭제**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+DELETE
- 기본 바로 가기 키 (Mac): ⌥⌦

## 플러그인 명령 ID

```
EEID_DELETE_RIGHT_WORD (4275)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.WordRight(true,1);
document.selection.Delete(1);
```

### \[VBScript\]

```vbscript
document.selection.WordRight true,1
document.selection.Delete 1
```
