# 다운그레이드 명령

## 요약

이 제품을 EmEditor Free로 다운그레이드합니다.

## 설명

이 제품을 EmEditor Professional에서 EmEditor Free로 다운그레이드합니다. 다운그레이드가 실행되기 전에 확인 메시지가 표시되며, 다운그레이드한 후에는 EmEditor가 다시 시작됩니다.

현재 기기의 등록은 해제되지 않습니다. 기기의 등록을 해제하려면 [**등록 정보**](registration_info) 대화 상자에서 **등록 취소**를 클릭합니다.

## 실행하는 방법

- 기본 메뉴: **도움말** \> **다운그레이드**
- [모든 명령](../tools/all_commands): **도움말** \> **다운그레이드**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_HELP_DOWNGRADE (3844)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3844);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3844
```
