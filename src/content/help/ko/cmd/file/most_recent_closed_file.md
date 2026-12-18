# 가장 최근에 닫은 파일 명령

## 요약

가장 최근 닫은 문서를 엽니다.

## 설명

가장 최근에 닫은 문서를 엽니다. 이 명령은 문서에서 저장하지 않은 변경 내용을 복구하지 않습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **열기** \> **가장 최근에 닫은 파일**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL + SHIFT + T
- 기본 바로 가기 키 (Mac): ⇧⌘T

## 플러그인 명령 ID

```
EEID_MOST_RECENT_CLOSED_FILE (4583)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4583);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4583
```
