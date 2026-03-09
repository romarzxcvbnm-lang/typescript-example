import { Employee } from "@/models/employee.model";
import { Person } from "@/models/person.model";
import { Pagination } from "@/models/utils.model";
import { useEffect, useRef, useState } from "react";
import { Text, TextInput, View } from "react-native";

export default function Home() {

    let variable: string = "string";
    let arr: string[] = ["1", "2", "3", "4"];

    const [employee, setEmployee] = useState<Employee>();

    useEffect(() => {
        const employeeData: Employee = { 
            id: 1, 
            first_name: "John", 
            last_name: "Doe", 
            middle_name: "T", 
            age: 20, 
            gender: "Male", 
            is_active: true,
            employee_id: 1,
            position: "Encoder",
            salary: 20000,
            address: [
                { id: 1, permanent_address: "Davao City" }
            ],
        }

        employeeData.callback = () => {
            return employeeData.first_name + ' ' + employeeData.last_name;
        }
        setEmployee(employeeData);
    }, []);

    console.log(employee?.callback());
    // console.log(employee);

    function greet(name: string, age?: number) : string {
        return name;
    }

    greet("Hello");
    // console.log(arr);


    const [employees, setEmployees] = useState<Pagination<Person>>();


    function calculate<T>(value: T) {
        if(typeof value === "string") {
            console.log(value, "string")
        } else if (typeof value === "number") {
            console.log(value, "number");
        }

        return 0;
    }

    // calculate<number>(200);
    // calculate<string>("string");


    const [person, setPerson] = useState({
    });

    const refElement = useRef<TextInput>(null);

    useEffect(() => {
        focusInput();
    }, []);


    function focusInput(): void {
        refElement.current.focus();
    }

    return (
        <View>
            <TextInput ref={refElement} />
            <Text>{variable}</Text>
            <Text>{employee?.age}</Text>
            {employees?.count}
            {employees?.next}
            {employees?.previous}
            {employees?.result.map((employee) => {
                return (
                    <View key={employee.id}>{employee.last_name}</View>
                )
            })}
        </View>
    )
}