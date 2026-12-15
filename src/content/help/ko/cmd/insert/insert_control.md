# 특수 문자 삽입 명령

## 요약

특수 문자를 삽입합니다.

## 설명

[**특수 문자 삽입** 사용자 지정 막대](../../dlg/insert_special/index)를 표시하거나 숨깁니다. 이 막대에서 문자를 검색하고 선택하여 커서 위치에 삽입할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **특수 문자 삽입**
- [모든 명령](../tools/all_commands): **삽입** \> **특수 문자 삽입**
- 도구 모음: ![특수 문자 삽입](../../images/insertcontrol.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL + SHIFT + I
- 기본 바로 가기 키 (Mac): ⇧⌘I

## 플러그인 명령 ID

```
EEID_INSERT_CONTROL (4197)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4197);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4197
```
