# 도구 작업 종료 명령

## 요약

현재 실행 중인 도구 작업을 종료합니다.

## 설명

현재 실행 중인 도구 작업을 종료합니다. 이 명령은 출력 모음을 사용하는 외부 도구가 생성한 모든 프로세스를 종료합니다.

## 실행하는 방법

- 기본 메뉴: **도구** \> **외부 도구** \> **도구 작업 종료**
- [모든 명령](all_commands): **도구** \> **도구 작업 종료**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+BREAK
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_TERMINATE_TOOL (4451)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4451);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4451
```
