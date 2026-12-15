# 모든 설정 초기화 명령
## 요약

EmEditor의 모든 설정을 초기화하고 EmEditor를 다시 시작합니다.

## 설명

EmEditor의 모든 설정을 초기화하고 EmEditor를 다시 시작합니다. 확인하면 EmEditor는 모든 문서를 닫고(수정된 문서는 저장할지 묻습니다), 작업 공간을 복원하지 않고 다시 시작합니다.

## 실행하는 방법

- 기본 메뉴: **도구** \> **모든 설정 초기화**
- [모든 명령](all_commands): **도구** \> **모든 설정 초기화**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_RESET_ALL (3860)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3860);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3860
```
