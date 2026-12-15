# 탭 활성화 - 켜짐 명령

## 요약

모든 창을 통합하도록 탭을 활성화합니다.

## 설명

모든 창을 통합하도록 탭을 활성화합니다. 탭이 이미 표시되어 있지만 문서가 그룹으로 나뉘어 있으면 이 명령은 모든 그룹을 통합합니다. 탭이 활성화되면 현재 열려 있는 모든 문서가 창 위쪽의 탭 메뉴에 표시됩니다. Windows 작업 표시줄에는 EmEditor
아이콘이 하나만 표시됩니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **창** \> **탭 활성화** \> **탭 활성화 - 켜짐**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_WINDOW_COMBINE_ON (4407)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4407);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4407
```
