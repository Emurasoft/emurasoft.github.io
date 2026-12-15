# 번호 매기기 명령

## 요약

커서 위치 또는 세로 선택에 번호를 삽입합니다.

## 설명

커서 위치, 선택 영역의 각 줄, 여러 선택 영역의 각 선택 영역 또는 CSV 모드에서 선택한 셀에 번호를 삽입합니다. 이 명령을 실행하면 [**번호 매기기 삽입** 대화 상자](../../dlg/insert_numbering/index)가 표시되며, 여기에서 삽입할 번호를 지정할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **번호 매기기**
- [모든 명령](../tools/all_commands): **삽입** \> **번호 매기기**
- 도구 모음: ![번호 매기기](../../images/numbering.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: ALT+N
- 기본 바로 가기 키 (Mac): ⌥⌘N

## 플러그인 명령 ID

```
EEID_NUMBERING (4558)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4558);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4558
```
