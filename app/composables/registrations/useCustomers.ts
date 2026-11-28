export interface ICustomerFormEdit {
    id: number,
    nameOne: string,
    nameTwo: string,
    email: string,
    personality: number,
    document: string,
    defaultPhone: string,
    nextContact: string,
}

export function useCustomerFormEdit (data?: ICustomerFormEdit) {
    const customer = ref<ICustomerFormEdit>({
        id: 1000,
        nameOne: 'DotCreative soluções em TI ltda',
        nameTwo: 'DotCreative',
        email: 'fornecedores@dotcreative.com.br',
        personality: 2,
        document: '16891963000162',
        defaultPhone: '(21) 97377-3451',
        nextContact: '25/11/2026 15:20',
    });

    return { customer }
}