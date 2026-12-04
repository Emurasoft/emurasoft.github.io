# 저장 없이 닫기 명령

## 요약

현재 파일을 저장하지 않고 닫습니다.

## 설명

이 명령은 현재 파일을 저장하지 않고 닫습니다. 모든 변경 사항은 취소됩니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **닫기** \> **저장 없이 닫기**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_APP_QUIT (4120)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4120);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4120
```
