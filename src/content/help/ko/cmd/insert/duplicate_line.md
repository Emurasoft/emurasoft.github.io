# 줄 복제 명령

## 요약

현재 논리 줄을 복제합니다.

## 설명

현재 논리 줄의 복사본을 그 줄 아래에 삽입합니다. 선택 영역이 있으면 선택 영역에 있는 모든 논리 줄이 선택 영역 아래에 복제됩니다. CSV 모드에서 셀이 선택되어 있으면 선택한 셀의 줄이 복제됩니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **줄 복제**
- [모든 명령](../tools/all_commands): **삽입** \> **줄 복제**
- 도구 모음: ![줄 복제](../../images/duplicateline.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+SHIFT+Y
- 기본 바로 가기 키 (Mac): ⌥⇧⌘↓

## 플러그인 명령 ID

```
EEID_DUPLICATE_LINE (4328)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.DuplicateLine();
```

### \[VBScript\]

```vbscript
document.selection.DuplicateLine
```
