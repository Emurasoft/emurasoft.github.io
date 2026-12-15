# 상표 삽입 명령

## 요약

상표 기호를 삽입합니다.

## 설명

커서 위치에 상표 기호(™)를 삽입합니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **기호** \> **상표**
- [모든 명령](../tools/all_commands): **삽입** \> **기호** \> **상표**
- 도구 모음: ![상표 삽입](../../images/insert_trademark.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: ALT+CTRL+T
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_INSERT_TRADEMARK (4316)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Text="™";
```

### \[VBScript\]

```vbscript
document.selection.Text="™"
```
