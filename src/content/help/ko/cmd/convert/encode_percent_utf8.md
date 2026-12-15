# 유니코드에서 퍼센트 인코딩으로 (UTF-8) 명령

## 요약

선택된 텍스트를 UTF-8 인코딩을 사용하여 퍼센트 인코딩으로 인코딩합니다.

## 설명

선택한 텍스트를 UTF-8 인코딩을 사용하여 퍼센트 인코딩으로 인코딩합니다.

선택 영역이 없으면 EmEditor가 문서 전체를 선택할지 묻습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **인코드/디코드** \> **유니코드를 퍼센트 인코딩으로 (UTF-8)**
- [모든 명령](../tools/all_commands): **변환** \> **인코드/디코드** \> **유니코드를 퍼센트 인코딩으로 (UTF-8)**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_ENCODE_PERCENT_UTF8 (3857)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3857);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3857
```
