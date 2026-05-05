export default function NewsContent(props) {
    return (
        <div className="col-md-4">
            <div class="card text-center">
                <div class="card-header">
                    {props.title}
                </div>
                <div class="card-body">
                    <p class="card-text">{props.content}</p>
                </div>
                <div class="card-footer text-body-secondary">
                    <a href="#" class="btn btn-primary">{props.btn}</a>
                </div>
            </div>
        </div>
    )
}