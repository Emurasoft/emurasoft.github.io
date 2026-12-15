# 업데이트 확인 명령

## 요약

Emurasoft 서버에 접속하여 이용가능한 EmEditor 최신 버전을 확인합니다.

## 설명

Emurasoft 서버에 연결하여 사용 가능한 EmEditor의 새 버전이 있는지 확인합니다. 이 작업에는 인터넷 연결이 필요합니다. EmEditor가 업데이트 확인을 마친 후 업데이트가 있으면 업데이트를 시작할지 묻는 메시지가 표시됩니다.

EmEditor(MSI)용 업데이트 검사기는 2027년 3월 31일(UTC) 이후 종료됩니다. 그 이후에는 이 명령을 사용할 수 없습니다.

이 명령은 Microsoft Store 버전에서는 사용할 수 없습니다. 휴대용 버전이거나 업데이트 기능을 설치하지 않은 경우에는 오류 메시지가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **도움말** \> **업데이트 확인**
- [모든 명령](../tools/all_commands): **도움말** \> **업데이트 확인**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_CHECK_UPDATES (4481)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4481);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4481
```
