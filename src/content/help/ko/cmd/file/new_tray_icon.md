# 트레이 아이콘 표시 명령 {{win}}

## 요약

새 시스템 트레이 아이콘이 나타납니다.

## 설명

이 명령은 Windows 작업 표시줄의 알림 영역에 EmEditor 트레이 아이콘을 표시합니다. EmEditor 트레이 아이콘이 이미 있으면 아무런 효과가 없습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **새로 만들기** \> **트레이 아이콘 보이기**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_NEW_TRAY_ICON (4121)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4121);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4121
```
