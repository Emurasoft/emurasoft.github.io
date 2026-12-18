# 갈고리형 부호 삽입 명령

## 요약

c 또는 C를 입력하여 갈고리형 부호가 붙은 c/C 문자를 삽입합니다..

## 설명

이 명령을 선택한 후 c 또는 C를 입력하면 커서 위치에 세디유가 붙은 문자(ç 또는 Ç)가 삽입됩니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **분음 부호** \> **갈고리형 부호**
- [모든 명령](../tools/all_commands): **삽입** \> **분음 부호** \> **갈고리형 부호**
- 도구 모음: ![갈고리형 삽입](../../images/insert_cedilla.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL + ,
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_INSERT_CEDILLA (4310)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4310);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4310
```
