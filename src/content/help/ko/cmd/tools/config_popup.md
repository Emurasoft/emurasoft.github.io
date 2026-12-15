# 구성 선택 (팝업 메뉴) 명령
## 요약

구성을 선택합니다(팝업 메뉴).

## 설명

[**지정한 구성 선택** 명령](select_config)(여러 메뉴 항목)과 [**구성 정의** 명령](config)을 보여 주는 팝업 메뉴를 표시합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](all_commands): **도구** \> **구성 선택** \> **구성 선택 (팝업 메뉴)**
- 도구 모음: ![구성 선택](../../images/configpopup.webp) (화살표
부분)
- 상태 표시줄: (구성 이름을 두 번 클릭)
- 기본 바로 가기 키: SHIFT + F11
- 기본 바로 가기 키 (Mac): ⇧F11

## 플러그인 명령 ID

```
EEID_CONFIG_POPUP (4220)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4220);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4220
```
