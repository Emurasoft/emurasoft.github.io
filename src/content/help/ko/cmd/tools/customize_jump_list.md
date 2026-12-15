# 점프 목록 사용자 지정 명령 {{win}}

## 요약

점프 목록을 사용자 지정합니다.

## 설명

**점프 목록** 메뉴가 선택된 상태로 **사용자 지정** 대화 상자의 [**메뉴** 페이지](../../dlg/customize/menus/index)를 표시합니다. 이 페이지에서 점프 목록을 사용자 지정할 수 있습니다. 점프 목록은 작업 표시줄에서 EmEditor 아이콘을 마우스 오른쪽 버튼으로 클릭하면 표시됩니다. 이 기능은 Windows 7 이상에서 사용할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](all_commands): **도구** \> **점프 목록 사용자 지정**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_CUSTOMIZE_JUMP_LIST (4455)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4455);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4455
```
