# 유로 삽입 명령

## 요약

유로 기호를 삽입합니다.

## 설명

커서 위치에 유로 기호(€)를 삽입합니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **기호** \> **유로**
- [모든 명령](../tools/all_commands): **삽입** \> **기호** \> **유로**
- 도구 모음: ![유로 삽입](../../images/insert_euro.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: ALT+CTRL+E
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_INSERT_EURO (4317)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Text="€";
```

### \[VBScript\]

```vbscript
document.selection.Text="€"
```
