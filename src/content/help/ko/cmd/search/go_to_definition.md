# 정의로 이동 명령 {{win}}

## 요약

기호 정의로 이동합니다.

## 설명

커서 위치에 있는 기호를 정의하는 파일을 열고 커서를 정의로 이동합니다. 정의는 언어 서버 프로토콜을 사용하여 찾습니다.

이 명령은 현재 구성 속성의 [**언어 서버** 페이지](../../dlg/properties/language_server/index)에서 이 기능을 지원하는 언어 서버가 사용하도록 설정된 경우에만 사용할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **검색** \> **정의로 이동**
- [모든 명령](../tools/all_commands): **검색** \> **정의로 이동**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_GO_TO_DEFINITION (23242)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23242);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23242
```
