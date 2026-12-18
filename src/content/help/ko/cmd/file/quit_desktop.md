# 저장 없이 모두 닫기 (현재 데스크톱만) 명령

## 요약

모든 열린 파일을 저장하지 않고 닫습니다 (현재 가상 데스크톱).

## 설명

현재 가상 데스크톱에서 열려 있는 모든 파일을 저장하지 않고 닫습니다. 모든 변경 내용은 삭제됩니다. [**기본 작업 영역 저장** 명령](save_workspace)으로 저장한 기본 작업 영역도 지워집니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **닫기** \> **저장 없이 모두 닫기 (현재 데스크톱만)**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_QUIT_DESKTOP (3936)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3936);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3936
```
