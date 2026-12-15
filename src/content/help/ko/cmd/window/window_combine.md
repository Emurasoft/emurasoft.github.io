# 탭 활성화 명령

## 요약

탭을 활성화하여 창을 통합하거나, 탭을 비활성화하여 모든 창을 분리합니다.

## 설명

탭이 비활성화되어 있으면 활성화하고, 이미 활성화되어 있으면 비활성화합니다. 탭이 활성화되면 현재 열려 있는 모든 문서가 창 위쪽의 탭 메뉴에 표시됩니다. Windows 작업 표시줄에는 EmEditor
아이콘이 하나만 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **창** \> **탭 활성화**
- [모든 명령](../tools/all_commands): **창** \> **탭 활성화** \> **탭 활성화**
- 도구 모음: ![탭 활성화](../../images/windowcombine.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_WINDOW_COMBINE (4342)
```

## 매크로

### \[JavaScript\]

```javascript
editor.EnableTab = !editor.EnableTab;
```

### \[VBScript\]

```vbscript
editor.EnableTab = Not editor.EnableTab
```
