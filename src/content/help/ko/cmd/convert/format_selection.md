# 선택 영역 서식 명령 {{win}}

## 요약

언어 서버 프로토콜을 사용하여 선택한 항목의 서식을 지정합니다.

## 설명

언어 서버 프로토콜을 사용하여 선택한 항목의 서식을 지정합니다.

이 명령은 현재 구성에서 서식 지정을 지원하는 언어 서버가 사용하도록 설정된 경우에만 사용할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **서식**
- [모든 명령](../tools/all_commands): **변환** \> **선택 영역 서식**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: Ctrl+K, F

## 플러그인 명령 ID

```
EEID_FORMAT_SELECTION (23245)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23245);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23245
```
