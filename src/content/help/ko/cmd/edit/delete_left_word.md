# 왼쪽 단어 삭제 명령

## 요약

커서의 왼쪽 단어를 삭제합니다.

## 설명

커서 위치에서 현재 줄의 이전 단어 뒤에 나오는 첫 번째 공백 문자까지 텍스트를 삭제합니다. 이 명령은 단어 앞의 공백을 삭제하지 않습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **삭제** \> **왼쪽 단어 삭제**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+BACKSPACE
- 기본 바로 가기 키 (Mac): ⌥⌫

## 플러그인 명령 ID

```
EEID_DELETE_LEFT_WORD (4280)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.WordLeft(true,1);
document.selection.Delete(1);
```

### \[VBScript\]

```vbscript
document.selection.WordLeft true,1
document.selection.Delete 1
```
