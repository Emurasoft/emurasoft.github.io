# 등록된 장치 페이지

[등록된 장치 페이지](https://support.emeditor.com/en/account/devices)에는 EmEditor를 등록한 모든 장치의 목록이 있습니다.

## 열

각 장치 레코드에는 다음 정보가 포함되어 있습니다.

1. **Device ID**: 이 장치의 식별자입니다. 장치는 레지스트리 키, 사용자 ID, 컴퓨터 ID의 고유한 조합을 가집니다. 새 장치에 EmEditor를 등록하면 새 장치 레코드가 만들어집니다. EmEditor가 갱신되면 새 장치가 만들어집니다.
2. **Registration key**: 이 장치를 등록하는 데 사용한 등록 키입니다. Stripe 구독을 사용한 경우 이 필드는 비어 있습니다.
3. **Stripe subscription ID**: 이 장치를 등록하는 데 사용한 Stripe 구독입니다. 등록 키를 사용한 경우 이 필드는 비어 있습니다.
4. **Registration date**: 장치에 EmEditor를 등록한 날짜입니다.
5. **Last validation date**: EmEditor가 등록을 확인하기 위해 마지막으로 서버에 연결한 날짜입니다. 확인은 장치에서 EmEditor를 열 때마다 한 번 수행됩니다. EmEditor는 확인 중에 서버에 연결할 수 있지만 매번 연결하지는 않습니다. 따라서 마지막 확인 날짜가 EmEditor를 마지막으로 연 날짜가 아닐 수 있습니다.
6. **Installation type**: EmEditor를 설치한 방법에 따라 "Desktop", "Portable" 또는 "Store App"일 수 있습니다.
7. **Label**: **제품 등록** 대화 상자의 **레이블** 필드에 입력한 내용이 들어 있습니다. 레이블을 사용하면 어느 컴퓨터가 이 장치 레코드에 해당하는지 알 수 있습니다.
8. **Edit/Unregister**: "Edit"를 클릭하면 레이블을 변경하고, 장치가 등록되어 있는지 확인하고, 장치 등록을 해제할 수 있습니다.

## 장치 제한

라이선스당 일정 수의 장치를 등록할 수 있습니다. 한도는 EULA에 명시되어 있습니다. 허용된 수보다 많은 장치를 등록하면 EmEditor에 알림이 표시됩니다.

## 등록 해제

장치에서 EmEditor 등록을 해제하려면 해당 장치에서 EmEditor를 제거하거나 **도움말** 메뉴에서 **다운그레이드**를 클릭하십시오. 이 표에서 Edit를 클릭하여 장치 등록을 해제할 수도 있습니다.

## 지원

등록에 문제가 있으면 [문의하기](https://www.emeditor.com/support/#contact)를 통해 지원을 받을 수 있습니다.

## 추가 정보

등록 및 확인 과정에 대한 기술 정보는 [블로그를 참조하십시오](https://ko.emeditor.com/general/new-validation-system-explained/).
