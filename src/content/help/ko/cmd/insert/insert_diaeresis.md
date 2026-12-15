# 분음 삽입 명령

## 요약

분음 문자를 a, e, i, o, u, y, A, E, I, O, U 또는 Y를 입력하여 삽입합니다.

## 설명

이 명령을 선택한 후 a, e, i, o, u, y, A, E, I, O, U 또는 Y를 입력하면 커서 위치에 분음 부호(움라우트라고도 함)가 붙은 문자(ä, ë, ï, ö, ü, ÿ, Ä, Ë, Ï, Ö, Ü 또는 Ÿ)가 삽입됩니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **분음 부호** \> **분음 부호표**
- [모든 명령](../tools/all_commands): **삽입** \> **분음 부호** \> **분음 부호표**
- 도구 모음: ![분음 삽입](../../images/insert_diaeresis.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL + SHIFT + ;
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_INSERT_DIAERESIS (4307)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4307);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4307
```
