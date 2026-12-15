# 세로 선택 명령

## 요약

세로 선택 모드를 설정/해제 합니다.

## 설명

열 선택 모드를 켜거나 끕니다. 이 명령을 사용하면 키보드로 여러 열의 문자를 강조 표시할 수 있습니다. 화살표 키로 커서를 이동하면 선택 영역이 늘어나거나 줄어듭니다. [**복사** 명령](edit_copy) 또는 [**자르기** 명령](edit_cut)을 선택하면 열 선택 모드가 끝납니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **선택 확장** \> **세로 선택**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+Shift+F8
- 기본 바로 가기 키 (Mac): ⇧⌘F8

## 플러그인 명령 ID

```
EEID_SELECT_BOX (4155)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4155);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4155
```
