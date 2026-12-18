# 업데이트 확인 사용자 지정 명령

## 요약

업데이트 확인 기능을 사용자 지정합니다.

## 설명

EmEditor가 업데이트를 확인하는 빈도와 업데이트를 다운로드하여 저장할 위치를 지정할 수 있는 **사용자 지정** 대화 상자의 [**업데이트** 페이지](../../dlg/customize/update/index)를 엽니다.

EmEditor(MSI)용 업데이트 검사기는 2027년 3월 31일(UTC) 이후 종료됩니다. 그 이후에는 이 명령을 사용할 수 없습니다.

이 명령은 Microsoft Store 버전에서는 사용할 수 없습니다. 휴대용 버전이거나 업데이트 기능을 설치하지 않은 경우에는 오류 메시지가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **도움말** \> **업데이트 확인 사용자 지정**
- [모든 명령](../tools/all_commands): **도움말** \> **업데이트 확인 사용자 지정**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_CUSTOMIZE_UPDATE_CHECKER (4482)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4482);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4482
```
