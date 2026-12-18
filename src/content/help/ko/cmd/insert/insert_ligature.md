# 합자 삽입 명령

## 요약

a, o, s, A 또는 O를 입력하여 합자를 삽입합니다..

## 설명

이 명령을 선택한 후 a, o, A 또는 O를 입력하면 커서 위치에 합자(æ, œ, Æ 또는 Œ)가 삽입되고, s를 입력하면 에스체트(ß)가 삽입됩니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **분음 부호** \> **합자**
- [모든 명령](../tools/all_commands): **삽입** \> **분음 부호** \> **합자**
- 도구 모음: ![합자 삽입](../../images/insert_ligature.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+SHIFT+7
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_INSERT_LIGATURE (4309)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4309);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4309
```
